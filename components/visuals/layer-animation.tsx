"use client"

import { motion } from "motion/react"

const loop = (delay = 0, duration = 2) => ({
  duration,
  delay,
  repeat: Infinity,
  repeatDelay: 0.6,
})
const box = "rounded-md border bg-background px-2 py-1 text-xs font-medium"

/** A small looping scene showing what one layer does. */
export function LayerAnimation({ n }: { n: number }) {
  return (
    <div
      aria-hidden
      className="relative flex h-32 items-center justify-center gap-2 overflow-hidden rounded-lg bg-muted"
    >
      {n === 7 && (
        <>
          <span className={box}>Browser</span>
          <div className="relative h-16 w-32">
            <motion.span
              className={`${box} absolute top-0`}
              animate={{ x: [0, 70], opacity: [0, 1, 0] }}
              transition={loop()}
            >
              GET /
            </motion.span>
            <motion.span
              className={`${box} absolute bottom-0`}
              animate={{ x: [60, 0], opacity: [0, 1, 0] }}
              transition={loop(1)}
            >
              200 OK
            </motion.span>
          </div>
          <span className={box}>Server</span>
        </>
      )}
      {n === 6 &&
        "HELLO".split("").map((c, i) => (
          <span
            key={i}
            className={`${box} relative grid size-9 place-items-center`}
          >
            <motion.span
              className="absolute"
              animate={{ opacity: [1, 0, 0, 1] }}
              transition={loop(i * 0.15, 3)}
            >
              {c}
            </motion.span>
            <motion.span
              className="absolute"
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={loop(i * 0.15, 3)}
            >
              {"#9$x!"[i]}
            </motion.span>
          </span>
        ))}
      {n === 5 && (
        <div className="flex gap-2">
          {["Open", "Talk", "Close"].map((s, i) => (
            <motion.span
              key={s}
              className={box}
              animate={{ opacity: [0.25, 1, 0.25], scale: [1, 1.15, 1] }}
              transition={{
                duration: 1,
                delay: i,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            >
              {s}
            </motion.span>
          ))}
        </div>
      )}
      {n === 4 &&
        [1, 2, 3, 4].map((i) => (
          <motion.span
            key={i}
            className={box}
            animate={{ x: [-140, 0, 0, 140], opacity: [0, 1, 1, 0] }}
            transition={loop(i * 0.25, 3)}
          >
            #{i}
          </motion.span>
        ))}
      {n === 3 && (
        <div className="relative h-24 w-64">
          <svg
            viewBox="0 0 256 96"
            className="absolute inset-0 text-muted-foreground"
          >
            <path
              d="M16 48 L90 16 L170 80 L240 48 M16 48 L90 80 L170 16 L240 48"
              fill="none"
              stroke="currentColor"
              strokeDasharray="4"
            />
          </svg>
          {[
            [16, 48],
            [90, 16],
            [90, 80],
            [170, 16],
            [170, 80],
            [240, 48],
          ].map(([x, y]) => (
            <span
              key={`${x}-${y}`}
              className="absolute size-4 rounded-full border-2 border-foreground bg-background"
              style={{ left: x - 8, top: y - 8 }}
            />
          ))}
          <motion.span
            className="absolute top-0 left-0 size-3 rounded-full bg-cyan-500"
            animate={{ x: [10, 84, 164, 234], y: [42, 10, 74, 42] }}
            transition={loop(0, 2.5)}
          />
        </div>
      )}
      {n === 2 && (
        <>
          <span className={box}>AA:01</span>
          <div className="w-36">
            <motion.span
              className={`${box} inline-block whitespace-nowrap`}
              animate={{ x: [0, 70] }}
              transition={loop()}
            >
              to BB:02
            </motion.span>
          </div>
          <span className={box}>BB:02</span>
        </>
      )}
      {n === 1 &&
        "10110010".split("").map((b, i) => (
          <div key={i} className="flex flex-col items-center gap-1 text-xs">
            <div className="flex h-14 items-end">
              <motion.span
                className="w-5 rounded-sm bg-violet-500"
                animate={{ height: b === "1" ? [8, 56, 8] : [8, 14, 8] }}
                transition={loop(i * 0.15, 1.2)}
              />
            </div>
            {b}
          </div>
        ))}
    </div>
  )
}
