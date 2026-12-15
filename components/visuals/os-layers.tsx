"use client"

import { useId, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  AppWindowIcon,
  ArrowCounterClockwiseIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  CaretRightIcon,
  CpuIcon,
  GearIcon,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type LayerId = "apps" | "os" | "hw"

const LAYERS = [
  {
    id: "apps" as LayerId,
    title: "Applications",
    examples: "Browser, VS Code, Games",
    note: "Programs you use. They never touch hardware directly.",
    icon: AppWindowIcon,
  },
  {
    id: "os" as LayerId,
    title: "Operating System",
    examples: "Kernel, drivers, file system",
    note: "The manager. It shares the hardware and keeps apps safe.",
    icon: GearIcon,
  },
  {
    id: "hw" as LayerId,
    title: "Hardware",
    examples: "CPU, RAM, disk, keyboard",
    note: "The real machine. It only follows instructions.",
    icon: CpuIcon,
  },
]

const SCENARIOS = [
  {
    name: "Save a file",
    steps: [
      {
        layer: "apps" as LayerId,
        text: "You press Ctrl+S in your editor. The app asks the OS to save the file.",
      },
      {
        layer: "os" as LayerId,
        text: "The OS checks your permission and finds free space on the disk.",
      },
      {
        layer: "hw" as LayerId,
        text: "The disk controller writes the bytes to the SSD.",
      },
      {
        layer: "os" as LayerId,
        text: "The OS records the file name and where it is stored.",
      },
      {
        layer: "apps" as LayerId,
        text: "The app shows 'Saved'. It never touched the disk itself.",
      },
    ],
  },
  {
    name: "Run two apps",
    steps: [
      {
        layer: "apps" as LayerId,
        text: "A browser and a music player both want the CPU at the same time.",
      },
      {
        layer: "os" as LayerId,
        text: "The OS gives the CPU to the browser for a few milliseconds.",
      },
      {
        layer: "hw" as LayerId,
        text: "The CPU runs the browser's instructions.",
      },
      {
        layer: "os" as LayerId,
        text: "Time is up. The OS pauses the browser and picks the music player.",
      },
      {
        layer: "hw" as LayerId,
        text: "The CPU now runs the music player's instructions.",
      },
      {
        layer: "apps" as LayerId,
        text: "Both look like they run together. The OS is just switching very fast.",
      },
    ],
  },
  {
    name: "Press a key",
    steps: [
      {
        layer: "hw" as LayerId,
        text: "You press a key. The keyboard sends a signal (an interrupt) to the CPU.",
      },
      {
        layer: "os" as LayerId,
        text: "The OS stops what it was doing and reads which key it was.",
      },
      {
        layer: "apps" as LayerId,
        text: "The OS hands the letter to the app that is in focus.",
      },
    ],
  },
]

export function OSLayers() {
  const uid = useId()
  const reduceMotion = useReducedMotion()
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [step, setStep] = useState(0)

  const scenario = SCENARIOS[scenarioIdx]
  const current = scenario.steps[step]
  const previous = step > 0 ? scenario.steps[step - 1] : null
  const isLast = step === scenario.steps.length - 1

  const layerIndex = (id: LayerId) => LAYERS.findIndex((l) => l.id === id)
  const direction =
    previous && previous.layer !== current.layer
      ? layerIndex(current.layer) > layerIndex(previous.layer)
        ? "down"
        : "up"
      : null

  const move = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 320, damping: 28 }

  function pickScenario(i: number) {
    setScenarioIdx(i)
    setStep(0)
  }

  return (
    <div className="not-typeset my-8 rounded-xl border bg-card p-4 text-card-foreground sm:p-6">
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {SCENARIOS.map((s, i) => (
          <Button
            key={s.name}
            role="tab"
            aria-selected={i === scenarioIdx}
            size="sm"
            variant={i === scenarioIdx ? "default" : "outline"}
            onClick={() => pickScenario(i)}
          >
            {s.name}
          </Button>
        ))}
      </div>

      <div className="flex flex-col">
        {LAYERS.map((layer, i) => {
          const active = layer.id === current.layer
          const Icon = layer.icon
          return (
            <div key={layer.id}>
              <motion.div
                animate={{ scale: active ? 1.015 : 1 }}
                transition={move}
                className={cn(
                  "relative flex items-center gap-4 rounded-lg border-2 p-4 transition-colors",
                  active
                    ? "border-primary bg-primary/10"
                    : "border-border bg-muted/30"
                )}
              >
                <div
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-md",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  <Icon size={24} weight={active ? "fill" : "regular"} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="leading-tight font-semibold">{layer.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {layer.examples}
                  </p>
                  <p className="mt-1 text-sm">{layer.note}</p>
                </div>

                <div className="flex size-6 shrink-0 items-center justify-center">
                  {active && (
                    <motion.span
                      layoutId={`packet-${uid}`}
                      transition={move}
                      className="size-4 rounded-full bg-primary shadow-[0_0_0_4px] shadow-primary/25"
                      aria-label="Current request"
                    />
                  )}
                </div>
              </motion.div>

              {i < LAYERS.length - 1 && (
                <div className="flex h-7 items-center justify-center text-muted-foreground">
                  <ArrowDownIcon size={14} />
                  <ArrowUpIcon size={14} />
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div
        className="mt-5 min-h-21 rounded-lg border bg-muted/50 p-4"
        aria-live="polite"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${scenarioIdx}-${step}`}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            <p className="mb-1 text-sm text-muted-foreground">
              Step {step + 1} of {scenario.steps.length}
              {direction === "down" && " - going down to the hardware"}
              {direction === "up" && " - coming back up"}
            </p>
            <p className="font-medium">{current.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center gap-2">
        {isLast ? (
          <Button size="sm" variant="outline" onClick={() => setStep(0)}>
            <ArrowCounterClockwiseIcon size={16} />
            Replay
          </Button>
        ) : (
          <Button size="sm" onClick={() => setStep(step + 1)}>
            Next step
            <CaretRightIcon size={16} />
          </Button>
        )}
        {step > 0 && !isLast && (
          <Button size="sm" variant="secondary" onClick={() => setStep(0)}>
            Start over
          </Button>
        )}
      </div>
    </div>
  )
}
