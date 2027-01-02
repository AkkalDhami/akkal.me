"use client"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import {
  PlayIcon,
  PauseIcon,
  CaretLeftIcon,
  CaretRightIcon,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LAYERS } from "./layer-explorer"

const LAST = 14 // 0-6 sender, 7 wire, 8-14 receiver

export function PacketJourney() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    if (step >= LAST) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPlaying(false)
      return
    }
    const id = setTimeout(() => setStep((s) => s + 1), 1400)
    return () => clearTimeout(id)
  }, [playing, step])

  const side = step < 7 ? "sender" : step === 7 ? "wire" : "receiver"
  const active =
    side === "sender"
      ? LAYERS[step]
      : side === "wire"
        ? LAYERS[6]
        : LAYERS[14 - step]
  // Headers still wrapped around the data, outermost first.
  const wrapped = LAYERS.filter(
    (l) => l.header && (side === "receiver" ? l.n <= active.n : l.n >= active.n)
  ).reverse()

  const message =
    side === "wire"
      ? "The frame crosses the network as bits."
      : side === "sender"
        ? `Sender, layer ${active.n}: ${active.header ? `adds ${active.header} information` : "passes the data down"}.`
        : `Receiver, layer ${active.n}: ${active.header ? `reads and removes ${active.header} information` : "passes the data up"}.`

  const stack = (who: "sender" | "receiver") => (
    <div className="flex flex-col gap-1">
      <p className="text-sm font-medium">
        {who === "sender" ? "Your laptop" : "Web server"}
      </p>
      {LAYERS.map((l) => {
        const on = side === who && active.n === l.n
        return (
          <div
            key={l.n}
            className={`rounded-md px-2 py-1 text-xs transition-colors ${on ? `${l.color} text-white` : "bg-muted"}`}
          >
            {l.n} {l.name}
          </div>
        )
      })}
    </div>
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Follow one request across the network</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-6">
          {stack("sender")}
          {stack("receiver")}
        </div>

        <div className="relative h-3 rounded-full bg-muted" aria-hidden>
          <motion.span
            className="absolute top-0 size-3 rounded-full bg-violet-600"
            animate={{
              left: side === "sender" ? "0%" : side === "wire" ? "50%" : "97%",
            }}
            transition={{ duration: 1 }}
          />
        </div>

        <div className="flex min-h-14 flex-wrap items-center justify-center gap-1">
          {side === "wire" ? (
            <span className="text-sm break-all tabular-nums">
              01001000 01010100 01010100 01010000
            </span>
          ) : (
            <AnimatePresence mode="popLayout">
              {wrapped.map((l) => (
                <motion.span
                  key={l.n}
                  layout
                  initial={{ opacity: 0, y: -16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  className={`${l.color} rounded px-2 py-2 text-xs font-medium text-white`}
                >
                  {l.header}
                </motion.span>
              ))}
              <motion.span
                key="data"
                layout
                className="rounded border px-3 py-2 text-xs font-medium"
              >
                Data
              </motion.span>
              {wrapped.some((l) => l.n === 2) && (
                <motion.span
                  key="fcs"
                  layout
                  exit={{ opacity: 0 }}
                  className="rounded bg-blue-600 px-2 py-2 text-xs text-white"
                >
                  FCS
                </motion.span>
              )}
            </AnimatePresence>
          )}
        </div>

        <p aria-live="polite" className="text-center text-sm">
          {message}
        </p>

        <div className="flex justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous step"
            disabled={step === 0}
            onClick={() => {
              setPlaying(false)
              setStep(step - 1)
            }}
          >
            <CaretLeftIcon />
          </Button>
          <Button
            onClick={() => {
              if (step === LAST) setStep(0)
              setPlaying(!playing)
            }}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
            {playing ? "Pause" : "Play"}
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next step"
            disabled={step === LAST}
            onClick={() => {
              setPlaying(false)
              setStep(step + 1)
            }}
          >
            <CaretRightIcon />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
