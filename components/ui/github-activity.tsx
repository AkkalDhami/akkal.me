/* eslint-disable react-hooks/refs */
/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Transition,
} from "motion/react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { GITHUB_URL } from "@/lib/constants"

export type ContributionLevel = 0 | 1 | 2 | 3 | 4

export type Contribution = {
  date: string
  count: number
  level: ContributionLevel
}

export type RepoContribution = {
  name: string
  count: number
  logo?: React.ReactNode
  href?: string
}

const DEFAULT_ACCENT = "#39d353"
const DEFAULT_CELL_SIZE = 11
const DEFAULT_LABEL = "Top contributions in:"
const DEFAULT_MONTHS = 12
const WEEKS_PER_MONTH = 365.25 / 12 / 7
const STACK_LIMIT = 3
const MIN_CARD_WIDTH = 420
const MIN_LABEL_WEEKS = 1
// cells shrink to fit the container, but never below this
const MIN_CELL_SIZE = 4

const gapFor = (cellSize: number) => Math.max(2, Math.round(cellSize / 4))
// never zero: weeks.slice(-0) would hand back the whole history instead of nothing
const weeksFor = (months: number) =>
  Math.max(1, Math.ceil(months * WEEKS_PER_MONTH))

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

const EASE_OUT = [0.22, 1, 0.36, 1] as const
const SPRING = { type: "spring", bounce: 0.2, duration: 0.62 } as const
const HEADER_SPRING = { ...SPRING, bounce: 0.45 } as const
const ROW_SPRING = { ...SPRING, bounce: 0.26, delay: 0.08 } as const
const ROW_OFFSET = 16
const CELL_FADE = { duration: 0.2, ease: EASE_OUT } as const
const TOOLTIP_FADE = { duration: 0.14, ease: EASE_OUT } as const
const TOOLTIP_EDGE = 8
const COLUMN_STAGGER = 0.012
const LABEL_BLUR = 6
const LABEL_REVEAL = { duration: 0.45, ease: EASE_OUT } as const

const LEVELS = [0, 1, 2, 3, 4] as const

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

function toMonthLabels(weeks: Contribution[][]) {
  const labels: (string | null)[] = weeks.map(() => null)
  const monthAt = (index: number) => weeks[index]?.[0]?.date.slice(5, 7)

  let start = 0
  for (let i = 1; i <= weeks.length; i++) {
    if (i < weeks.length && monthAt(i) === monthAt(start)) continue
    // a shorter run is narrower than the label itself, so it would sit under the next month
    if (i - start >= MIN_LABEL_WEEKS) {
      labels[start] = MONTH_NAMES[Number(monthAt(start)) - 1] ?? null
    }
    start = i
  }

  return labels
}

const LEVEL_OPACITY: Record<ContributionLevel, number> = {
  0: 0,
  1: 0.3,
  2: 0.52,
  3: 0.76,
  4: 1,
}

type LevelStyle = { backgroundColor: string; opacity: number }

type HoveredDay = { day: Contribution; x: number; y: number }

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

function describeDay({ count, date }: Contribution) {
  const noun = count === 1 ? "contribution" : "contributions"
  return `${count} ${noun} on ${DATE_FORMAT.format(new Date(`${date}T00:00:00`))}`
}

const CALENDAR_API = "https://github-contributions-api.jogruber.de/v4"
const EVENTS_API = "https://api.github.com/users"

type ApiDay = { date: string; count: number; level: number }
type PushEvent = {
  type: string
  repo?: { name: string }
  payload?: { commits?: unknown[] }
}

async function fetchCalendar(login: string, year?: number) {
  const yearParam = year ? `y=${year}` : "y=last"
  const res = await fetch(`${CALENDAR_API}/${login}?${yearParam}`)
  if (!res.ok) return null

  const days: ApiDay[] = (await res.json())?.contributions ?? []
  if (!days.length) return null

  // columns are weeks, so the first day has to be a sunday or every column shears
  const start = days.findIndex(
    (day) => new Date(`${day.date}T00:00:00Z`).getUTCDay() === 0
  )

  return days.slice(start < 0 ? 0 : start).map<Contribution>((day) => ({
    date: day.date,
    count: day.count,
    level: Math.min(4, Math.max(0, day.level)) as ContributionLevel,
  }))
}

async function fetchRepos(login: string): Promise<RepoContribution[]> {
  const res = await fetch(`${EVENTS_API}/${login}/events/public?per_page=100`)
  if (!res.ok) return []

  const events: PushEvent[] = await res.json()
  const counts = new Map<string, number>()

  for (const event of events) {
    if (event.type !== "PushEvent" || !event.repo) continue
    const commits = event.payload?.commits?.length ?? 1
    counts.set(event.repo.name, (counts.get(event.repo.name) ?? 0) + commits)
  }

  return [...counts.entries()]
    .sort(([, a], [, b]) => b - a)
    .slice(0, STACK_LIMIT)
    .map(([fullName, count]) => {
      const [owner, name] = fullName.split("/")
      return {
        name,
        count,
        href: `https://github.com/${fullName}`,
        // github has no repo logo, only an owner avatar, so own repos use the initial
        logo:
          owner.toLowerCase() === login.toLowerCase() ? undefined : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`https://github.com/${owner}.png?size=64`} alt="" />
          ),
      }
    })
}

function useGitHubUser(login?: string, year?: number) {
  const [data, setData] = React.useState<{
    contributions: Contribution[]
    repos: RepoContribution[]
  }>()

  React.useEffect(() => {
    if (!login) return
    let active = true

    Promise.all([fetchCalendar(login, year), fetchRepos(login)])
      .then(([contributions, repos]) => {
        if (active && contributions) setData({ contributions, repos })
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [login, year])

  return data
}

function emptyDays(weeks: number): Contribution[] {
  const today = new Date()
  return Array.from({ length: weeks * 7 }, (_, i) => {
    const date = new Date(today)
    date.setDate(date.getDate() - (weeks * 7 - 1 - i))
    return {
      date: date.toISOString().slice(0, 10),
      count: 0,
      level: 0 as ContributionLevel,
    }
  })
}

function toScale(accent: string | string[]): LevelStyle[] {
  if (typeof accent === "string") {
    return LEVELS.map((level) => ({
      backgroundColor: accent,
      opacity: LEVEL_OPACITY[level],
    }))
  }

  const colors = accent.length > 4 ? accent : ["transparent", ...accent]
  return LEVELS.map((level) => {
    const color = colors[level] ?? colors.at(-1) ?? "transparent"
    return { backgroundColor: color, opacity: color === "transparent" ? 0 : 1 }
  })
}

function toWeeks(contributions: Contribution[]) {
  const weeks: Contribution[][] = []
  for (let i = 0; i < contributions.length; i += 7) {
    weeks.push(contributions.slice(i, i + 7))
  }
  return weeks
}

// measures the container so the grid can shrink its cells to fit,
// instead of dropping the oldest weeks (which is what hid January)
function useContainerWidth() {
  const ref = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState<number>()

  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const measure = () => setWidth(el.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, width] as const
}

/* -------------------------------------------------------------------------- */
/*  Snake: the graph itself is the playfield                                  */
/* -------------------------------------------------------------------------- */

type Point = { x: number; y: number }
type GameStatus = "idle" | "playing" | "over" | "won"
type Game = {
  levels: number[][] // levels[column][row]; eaten cells are zeroed
  counts: number[][]
  snake: Point[] // head first
  dir: Point
  queue: Point[] // buffered turns, so fast key taps are not lost
  score: number // contributions eaten
  eaten: number
  total: number
}

const ROWS = 7
const START_TICK = 140 // ms per move, speeds up as the snake grows
const MIN_TICK = 70
const BEST_KEY = "github-snake-best"

const KEYS: Record<string, Point> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  w: { x: 0, y: -1 },
  s: { x: 0, y: 1 },
  a: { x: -1, y: 0 },
  d: { x: 1, y: 0 },
}

const formatNumber = (n: number) => new Intl.NumberFormat("en-US").format(n)

// the last week of the current year is short, so fill it with empty cells
// while playing, otherwise the snake would have a hole to fall through
function padWeeks(weeks: Contribution[][]) {
  return weeks.map((week) =>
    week.length >= ROWS
      ? week
      : [
          ...week,
          ...Array.from({ length: ROWS - week.length }, (_, i) => ({
            date: `pad-${i}`,
            count: 0,
            level: 0 as ContributionLevel,
          })),
        ]
  )
}

function newGame(weeks: Contribution[][]): Game {
  const levels = weeks.map((week) =>
    Array.from({ length: ROWS }, (_, y) => week[y]?.level ?? 0)
  )
  const counts = weeks.map((week) =>
    Array.from({ length: ROWS }, (_, y) => week[y]?.count ?? 0)
  )

  const y = Math.floor(ROWS / 2)
  const snake = [
    { x: 4, y },
    { x: 3, y },
    { x: 2, y },
  ]
  for (const part of snake) levels[part.x][part.y] = 0

  const total = levels.reduce(
    (sum, col) => sum + col.filter((level) => level > 0).length,
    0
  )

  return {
    levels,
    counts,
    snake,
    dir: { x: 1, y: 0 },
    queue: [],
    score: 0,
    eaten: 0,
    total,
  }
}

function step(game: Game): "ok" | "dead" | "won" {
  const dir = game.queue.shift() ?? game.dir
  game.dir = dir

  const cols = game.levels.length
  const head = game.snake[0]
  // the grid wraps, so the snake leaves one edge and comes back on the other
  const next = {
    x: (head.x + dir.x + cols) % cols,
    y: (head.y + dir.y + ROWS) % ROWS,
  }

  // the tail moves out of the way this tick, so it is safe to step onto
  const body = game.snake.slice(0, -1)
  if (body.some((part) => part.x === next.x && part.y === next.y)) return "dead"

  game.snake.unshift(next)
  if (game.levels[next.x][next.y] > 0) {
    game.score += game.counts[next.x][next.y]
    game.eaten += 1
    game.levels[next.x][next.y] = 0
    if (game.eaten >= game.total) return "won"
  } else {
    game.snake.pop()
  }
  return "ok"
}

function useSnakeGame(
  weeks: Contribution[][],
  observed: React.RefObject<HTMLElement | null>
) {
  const gameRef = React.useRef<Game | null>(null)
  const swipeRef = React.useRef<Point | null>(null)
  const [status, setStatus] = React.useState<GameStatus>("idle")
  const [, setFrame] = React.useState(0)
  const [best, setBest] = React.useState(0)

  const padded = React.useMemo(() => padWeeks(weeks), [weeks])
  // nothing to eat until the real data has loaded
  const canPlay =
    weeks.length >= 8 && weeks.some((week) => week.some((d) => d.level > 0))

  React.useEffect(() => {
    try {
      setBest(Number(localStorage.getItem(BEST_KEY)) || 0)
    } catch {}
  }, [])

  // switching year swaps the whole graph, so the running game ends
  React.useEffect(() => {
    gameRef.current = null
    setStatus("idle")
  }, [weeks])

  const finish = React.useCallback((result: "dead" | "won") => {
    const game = gameRef.current
    if (!game) return
    setStatus(result === "won" ? "won" : "over")
    setBest((prev) => {
      const next = Math.max(prev, game.score)
      try {
        localStorage.setItem(BEST_KEY, String(next))
      } catch {}
      return next
    })
  }, [])

  const reset = React.useCallback(() => {
    gameRef.current = null
    setStatus("idle")
  }, [])

  const start = React.useCallback(() => {
    if (!canPlay) return
    gameRef.current = newGame(padded)
    setStatus("playing")
    setFrame((f) => f + 1)
  }, [canPlay, padded])

  const turn = React.useCallback((dir: Point) => {
    const game = gameRef.current
    if (!game) return
    const last = game.queue.at(-1) ?? game.dir
    const same = dir.x === last.x && dir.y === last.y
    const reverse = dir.x === -last.x && dir.y === -last.y
    if (same || reverse || game.queue.length >= 2) return
    game.queue.push(dir)
  }, [])

  // one move per tick; each tick re-renders the cells that changed
  React.useEffect(() => {
    if (status !== "playing") return
    let id = 0

    const run = () => {
      const game = gameRef.current
      if (!game) return
      const result = step(game)
      setFrame((f) => f + 1)
      if (result !== "ok") {
        finish(result)
        return
      }
      id = window.setTimeout(
        run,
        Math.max(MIN_TICK, START_TICK - game.snake.length * 0.35)
      )
    }

    id = window.setTimeout(run, START_TICK)
    return () => window.clearTimeout(id)
  }, [status, finish])

  // keyboard steering, only while a game is running
  React.useEffect(() => {
    if (status !== "playing") return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") return reset()
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
      const dir = KEYS[key]
      if (!dir) return
      event.preventDefault() // arrows must not scroll the page mid-game
      turn(dir)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [status, turn, reset])

  // scrolling the graph out of view ends the game instead of running unseen
  React.useEffect(() => {
    const el = observed.current
    if (status !== "playing" || !el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) reset()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [status, observed, reset])

  const swipe = {
    onPointerDown: (event: React.PointerEvent) => {
      swipeRef.current = { x: event.clientX, y: event.clientY }
    },
    onPointerMove: (event: React.PointerEvent) => {
      const from = swipeRef.current
      if (!from || status !== "playing") return
      const dx = event.clientX - from.x
      const dy = event.clientY - from.y
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 16) return
      turn(
        Math.abs(dx) > Math.abs(dy)
          ? { x: Math.sign(dx), y: 0 }
          : { x: 0, y: Math.sign(dy) }
      )
      swipeRef.current = { x: event.clientX, y: event.clientY }
    },
    onPointerUp: () => {
      swipeRef.current = null
    },
    onPointerCancel: () => {
      swipeRef.current = null
    },
  }

  return {
    status,
    game: gameRef.current,
    best,
    canPlay,
    weeks: status === "idle" ? weeks : padded,
    start,
    reset,
    swipe,
  }
}

const SnakeControls = ({
  status,
  score,
  best,
  canPlay,
  onStart,
  onReset,
}: {
  status: GameStatus
  score: number
  best: number
  canPlay: boolean
  onStart: () => void
  onReset: () => void
}) => {
  const message =
    status === "playing"
      ? `${formatNumber(score)} contributions eaten`
      : status === "over"
        ? `Game over. Ate ${formatNumber(score)}, best ${formatNumber(best)}.`
        : status === "won"
          ? "You ate my entire year. Nothing left to commit."
          : best > 0
            ? `Best: ${formatNumber(best)} contributions`
            : "Arrow keys, WASD or swipe to steer."

  const pill =
    "inline-flex shrink-0 items-center justify-center rounded-full border px-2.5 py-1 text-xs font-medium transition-colors"

  return (
    <div className="flex flex-wrap items-center gap-3">
      {status === "playing" ? (
        <button
          type="button"
          onClick={onReset}
          className={cn(
            pill,
            "bg-muted text-muted-foreground hover:bg-muted/80"
          )}
        >
          Quit
        </button>
      ) : (
        <>
          <button
            type="button"
            disabled={!canPlay}
            onClick={(event) => {
              // drop focus so space or enter mid-game cannot press it again
              event.currentTarget.blur()
              onStart()
            }}
            className={cn(
              pill,
              "bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50"
            )}
          >
            {status === "idle" ? "Play snake" : "Play again"}
          </button>
          {status !== "idle" && (
            <button
              type="button"
              onClick={onReset}
              className={cn(
                pill,
                "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              Reset graph
            </button>
          )}
        </>
      )}
      <span
        aria-live="polite"
        className="text-sm font-medium text-muted-foreground tabular-nums"
      >
        {message}
      </span>
    </div>
  )
}

/* -------------------------------------------------------------------------- */

const Tooltip = ({
  hovered,
  reduceMotion,
}: {
  hovered: HoveredDay
  reduceMotion: boolean | null
}) => {
  const ref = React.useRef<HTMLDivElement>(null)
  const [left, setLeft] = React.useState(hovered.x)

  useIsoLayoutEffect(() => {
    const half = (ref.current?.offsetWidth ?? 0) / 2
    const edge = TOOLTIP_EDGE + half
    setLeft(Math.min(Math.max(hovered.x, edge), window.innerWidth - edge))
  }, [hovered])

  return createPortal(
    <div
      className="pointer-events-none fixed z-50"
      style={{
        left,
        top: hovered.y,
        transform: "translate(-50%, calc(-100% - 8px))",
      }}
    >
      <motion.div
        ref={ref}
        className="rounded-md bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background shadow-md"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
        transition={reduceMotion ? { duration: 0 } : TOOLTIP_FADE}
      >
        {describeDay(hovered.day)}
      </motion.div>
    </div>,
    document.body
  )
}

// memoised so a game tick only re-renders the cells that actually changed
const GridCell = React.memo(function GridCell({
  day,
  cellSize,
  levelStyle,
  delay,
  snake,
  eaten,
  reduceMotion,
  onEnter,
}: {
  day: Contribution
  cellSize: number
  levelStyle: LevelStyle
  delay: number
  snake: number // 0 when the snake is not here, otherwise its opacity
  eaten: boolean
  reduceMotion: boolean | null
  onEnter: (day: Contribution, el: HTMLElement) => void
}) {
  return (
    <motion.div
      onPointerEnter={(event) => onEnter(day, event.currentTarget)}
      className="shrink-0 rounded-[3px] bg-foreground/8"
      style={{ width: cellSize, height: cellSize }}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ ...CELL_FADE, delay: reduceMotion ? 0 : delay }}
    >
      <div
        className={cn(
          "h-full w-full rounded-[3px]",
          snake > 0 && "bg-foreground"
        )}
        style={
          snake > 0 ? { opacity: snake } : eaten ? { opacity: 0 } : levelStyle
        }
      />
    </motion.div>
  )
})

const ContributionGrid = ({
  weeks: visible,
  scale,
  cellSize: baseCellSize,
  showMonths,
  label,
  reduceMotion,
  status,
  game,
  swipe,
}: {
  weeks: Contribution[][]
  scale: LevelStyle[]
  cellSize: number
  showMonths: boolean
  label: string
  reduceMotion: boolean | null
  status: GameStatus
  game: Game | null
  swipe: ReturnType<typeof useSnakeGame>["swipe"]
}) => {
  const gap = gapFor(baseCellSize)
  const [ref, containerWidth] = useContainerWidth()
  const [hovered, setHovered] = React.useState<HoveredDay>()
  const interactive = status === "idle"

  // shrink the cells so every week fits in the available width
  const fitted = containerWidth
    ? Math.floor((containerWidth + gap) / visible.length) - gap
    : baseCellSize
  const cellSize = Math.max(MIN_CELL_SIZE, Math.min(baseCellSize, fitted))

  const sweepEnd = (visible.length - 1) * COLUMN_STAGGER + CELL_FADE.duration

  const onEnter = React.useCallback(
    (day: Contribution, el: HTMLElement) => {
      if (!interactive) return
      const cell = el.getBoundingClientRect()
      setHovered({ day, x: cell.left + cell.width / 2, y: cell.top })
    },
    [interactive]
  )

  React.useEffect(() => {
    if (!interactive) setHovered(undefined)
  }, [interactive])

  // snake segments by cell, fading from the head down to the tail
  const snakeAt = new Map<number, number>()
  if (game) {
    const length = game.snake.length
    game.snake.forEach((part, i) => {
      const opacity =
        i === 0 ? 1 : Math.round((0.85 - 0.4 * (i / length)) * 100) / 100
      snakeAt.set(part.x * ROWS + part.y, opacity)
    })
  }

  return (
    <div
      ref={ref}
      data-slot="github-activity-grid"
      role="img"
      aria-label={label}
      className="relative"
    >
      {showMonths && (
        <motion.div
          className="flex"
          style={{ gap, marginBottom: gap }}
          initial={
            reduceMotion
              ? false
              : { opacity: 0, filter: `blur(${LABEL_BLUR}px)` }
          }
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{
            ...LABEL_REVEAL,
            delay: reduceMotion ? 0 : sweepEnd,
          }}
        >
          {toMonthLabels(visible).map((month, index) => (
            <div
              key={index}
              className="relative h-3 shrink-0"
              style={{ width: cellSize }}
            >
              {month && (
                <span className="absolute top-0 left-0 text-xs leading-none text-muted-foreground">
                  {month}
                </span>
              )}
            </div>
          ))}
        </motion.div>
      )}

      <div
        className="flex overflow-hidden"
        style={{ gap, touchAction: status === "playing" ? "none" : "auto" }}
        onPointerLeave={() => setHovered(undefined)}
        {...swipe}
      >
        {visible.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col" style={{ gap }}>
            {week.map((day, row) => (
              <GridCell
                key={day.date}
                day={day}
                cellSize={cellSize}
                levelStyle={scale[day.level] ?? scale[0]}
                delay={weekIndex * COLUMN_STAGGER}
                snake={snakeAt.get(weekIndex * ROWS + row) ?? 0}
                eaten={
                  !!game && day.level > 0 && game.levels[weekIndex]?.[row] === 0
                }
                reduceMotion={reduceMotion}
                onEnter={onEnter}
              />
            ))}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {hovered && (
          <Tooltip
            key="tooltip"
            hovered={hovered}
            reduceMotion={reduceMotion}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

const Avatar = ({
  repo,
  layoutId,
  transition,
  className,
}: {
  repo: RepoContribution
  layoutId: string
  transition: Transition
  className?: string
}) => (
  <motion.span
    layoutId={layoutId}
    transition={transition}
    className={cn(
      "grid size-7 shrink-0 place-items-center overflow-hidden rounded-full bg-neutral-200 text-[11px] font-medium text-foreground/70 uppercase ring-2 ring-background dark:bg-neutral-800",
      "[&_img]:size-full [&_img]:object-cover [&_svg]:size-full",
      className
    )}
  >
    {repo.logo ?? repo.name.charAt(0)}
  </motion.span>
)

const RepoRow = ({
  repo,
  layoutId,
  transition,
}: {
  repo: RepoContribution
  layoutId: string
  transition: Transition
}) => {
  const className =
    "flex items-center gap-3 rounded-lg mx-2 px-2 py-2 transition-colors hover:bg-foreground/5"

  const content = (
    <>
      <Avatar repo={repo} layoutId={layoutId} transition={transition} />
      <span className="flex-1 truncate text-sm text-foreground">
        {repo.name}
      </span>
      <span className="text-sm text-foreground/70 tabular-nums">
        {repo.count}
      </span>
    </>
  )

  return repo.href ? (
    <a href={repo.href} target="_blank" rel="noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  )
}

const Chevron = ({
  open,
  transition,
}: {
  open: boolean
  transition: Transition
}) => (
  <motion.svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className="size-7 text-[#C4C9CC] dark:text-[#3E4346]"
    initial={false}
    animate={{ rotate: open ? 180 : 0 }}
    transition={transition}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m16 10-4 4-4-4" />
  </motion.svg>
)

export type GitHubActivityProps = React.ComponentProps<"div"> & {
  username?: string
  contributions?: Contribution[]
  repos?: RepoContribution[]
  year?: number
  accent?: string | string[]
  cellSize?: number
  months?: number
  showMonths?: boolean
  showRepos?: boolean
  /** adds a "Play snake" button that turns the graph into the playfield */
  playable?: boolean
  label?: string
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const GitHubActivity = ({
  className,
  username,
  contributions: contributionsProp = [],
  repos: reposProp = [],
  year,
  accent = DEFAULT_ACCENT,
  cellSize = DEFAULT_CELL_SIZE,
  months = DEFAULT_MONTHS,
  showMonths = false,
  showRepos = false,
  playable = false,
  label = DEFAULT_LABEL,
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  style,
  ...props
}: GitHubActivityProps) => {
  const reduceMotion = useReducedMotion()
  const uid = React.useId()
  const footerRef = React.useRef<HTMLDivElement>(null)
  const [openState, setOpenState] = React.useState(defaultOpen)

  const open = openProp ?? openState
  const toggle = () => {
    if (openProp === undefined) setOpenState(!open)
    onOpenChange?.(!open)
  }

  const needsFetch = !contributionsProp.length || !reposProp.length
  const fetched = useGitHubUser(needsFetch ? username : undefined, year)
  const placeholder = React.useMemo(
    () => (username ? emptyDays(weeksFor(months)) : []),
    [username, months]
  )

  const contributions = contributionsProp.length
    ? contributionsProp
    : (fetched?.contributions ?? placeholder)
  const repos = reposProp.length ? reposProp : (fetched?.repos ?? [])

  const scale = React.useMemo(() => toScale(accent), [accent])
  const transition = reduceMotion ? { duration: 0 } : SPRING
  const headerTransition = reduceMotion ? { duration: 0 } : HEADER_SPRING
  const rowTransition = reduceMotion ? { duration: 0 } : ROW_SPRING

  const kick = reduceMotion ? {} : { x: ROW_OFFSET, y: ROW_OFFSET }
  const listMotion = {
    initial: { opacity: 0, ...kick },
    animate: { opacity: 1, x: 0, y: 0 },
    exit: { opacity: 0, ...kick },
  }

  const total = React.useMemo(
    () => contributions.reduce((sum, day) => sum + day.count, 0),
    [contributions]
  )

  const parsedYear = Number(contributions.at(-1)?.date.slice(0, 4))
  const displayYear = year ?? (Number.isFinite(parsedYear) ? parsedYear : null)
  const heading = `${new Intl.NumberFormat("en-US", {}).format(
    total
  )} contributions${displayYear ? ` in ${displayYear}` : ""}`

  // every week of the year, never dropping the oldest ones
  const weeks = React.useMemo(() => {
    const all = toWeeks(contributions)
    return all.slice(-Math.min(all.length, weeksFor(months)))
  }, [contributions, months])

  const snake = useSnakeGame(weeks, footerRef)

  const gap = gapFor(cellSize)
  const columns = Math.min(
    Math.ceil(contributions.length / 7),
    weeksFor(months)
  )
  // no card padding here, so none is added back. max-w-full lets the card
  // shrink with its parent and the grid shrinks the cells to match.
  const width = Math.max(MIN_CARD_WIDTH, columns * (cellSize + gap) - gap)

  return (
    <div
      data-slot="github-activity"
      className={cn(
        "relative max-w-full overflow-auto",
        showRepos && repos.length > 0 && "pb-19",
        className
      )}
      style={{ width, ...style }}
      {...props}
    >
      <ContributionGrid
        weeks={playable ? snake.weeks : weeks}
        scale={scale}
        cellSize={cellSize}
        showMonths={showMonths}
        label={heading}
        reduceMotion={reduceMotion}
        status={playable ? snake.status : "idle"}
        game={playable ? snake.game : null}
        swipe={snake.swipe}
      />

      <div
        ref={footerRef}
        className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2"
      >
        {playable && (
          <SnakeControls
            status={snake.status}
            score={snake.game?.score ?? 0}
            best={snake.best}
            canPlay={snake.canPlay}
            onStart={snake.start}
            onReset={snake.reset}
          />
        )}
        <p className="ml-auto text-right text-sm font-medium text-muted-foreground">
          {heading} on{" "}
          <Link
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-primary"
          >
            Github
          </Link>
        </p>
      </div>

      {showRepos && repos.length > 0 && (
        <motion.div
          layout
          id={`${uid}-panel`}
          data-slot="github-activity-panel"
          data-state={open ? "open" : "closed"}
          className={cn(
            "absolute inset-x-3 bottom-3 overflow-hidden bg-card/90 backdrop-blur-xl",
            open && "top-3"
          )}
          style={{ borderRadius: 18 }}
          transition={transition}
        >
          <motion.div
            layout="position"
            transition={headerTransition}
            className="flex items-center justify-between gap-3 px-4 py-3"
          >
            <span className="truncate text-sm text-foreground">{label}</span>

            <div className="flex items-center gap-3">
              {!open && (
                <div className="flex items-center">
                  {repos.slice(0, STACK_LIMIT).map((repo, index) => (
                    <Avatar
                      key={index}
                      repo={repo}
                      layoutId={`${uid}-${index}`}
                      transition={transition}
                      className="-ml-2 first:ml-0"
                    />
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={toggle}
                aria-expanded={open}
                aria-controls={`${uid}-panel`}
                aria-label={
                  open ? "Hide top repositories" : "Show top repositories"
                }
                className="grid size-7 shrink-0 place-items-center rounded-full bg-card"
              >
                <Chevron open={open} transition={transition} />
              </button>
            </div>
          </motion.div>

          <AnimatePresence initial={false} mode="popLayout">
            {open && (
              <motion.ul
                key="list"
                layout="position"
                {...listMotion}
                transition={rowTransition}
                className="px-0.5 pb-1"
              >
                {repos.map((repo, index) => (
                  <li key={index}>
                    <RepoRow
                      repo={repo}
                      layoutId={`${uid}-${index}`}
                      transition={transition}
                    />
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}

export { GitHubActivity }
