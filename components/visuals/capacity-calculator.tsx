"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "../ui/input"

const SECONDS_PER_DAY = 100_000 // rounded from 86,400 for mental math

const FIELDS = [
  { key: "dau", label: "Daily active users (millions)" },
  { key: "writes", label: "Writes per user per day" },
  { key: "reads", label: "Reads per user per day" },
  { key: "sizeKb", label: "Size of one write (KB)" },
  { key: "peak", label: "Peak factor" },
  { key: "years", label: "Years to keep data" },
  { key: "copies", label: "Copies (replicas)" },
] as const

type Values = Record<(typeof FIELDS)[number]["key"], number>

const PRESETS: { label: string; values: Values }[] = [
  {
    label: "Social posts",
    values: {
      dau: 10,
      writes: 2,
      reads: 100,
      sizeKb: 1,
      peak: 3,
      years: 5,
      copies: 3,
    },
  },
  {
    label: "Chat",
    values: {
      dau: 50,
      writes: 40,
      reads: 40,
      sizeKb: 0.2,
      peak: 3,
      years: 1,
      copies: 3,
    },
  },
  {
    label: "URL shortener",
    values: {
      dau: 1,
      writes: 1,
      reads: 100,
      sizeKb: 0.5,
      peak: 3,
      years: 5,
      copies: 3,
    },
  },
]

const num = (n: number) =>
  n.toLocaleString("en-US", { maximumFractionDigits: 1 })

function bytes(value: number) {
  const units = ["B", "KB", "MB", "GB", "TB", "PB"]
  let v = value
  let i = 0
  while (v >= 1000 && i < units.length - 1) {
    v /= 1000
    i++
  }
  return `${num(v)} ${units[i]}`
}

export function CapacityCalculator() {
  const [values, setValues] = useState<Values>(PRESETS[0].values)

  const users = values.dau * 1_000_000
  const writeQps = (users * values.writes) / SECONDS_PER_DAY
  const readQps = (users * values.reads) / SECONDS_PER_DAY
  const perDay = users * values.writes * values.sizeKb * 1000
  const total = perDay * 365 * values.years

  const results = [
    [
      "Write QPS (average / peak)",
      `${num(writeQps)} / ${num(writeQps * values.peak)}`,
    ],
    [
      "Read QPS (average / peak)",
      `${num(readQps)} / ${num(readQps * values.peak)}`,
    ],
    ["New data per day", bytes(perDay)],
    ["Total storage, one copy", bytes(total)],
    ["Total storage, all copies", bytes(total * values.copies)],
    ["Average read bandwidth", `${bytes(readQps * values.sizeKb * 1000)}/s`],
  ]

  return (
    <div className="not-typeset my-8 rounded-xl border bg-card p-4 text-card-foreground sm:p-6">
      <div className="mb-4 flex flex-wrap gap-2">
        {PRESETS.map((preset) => {
          const active = preset.values === values
          return (
            <Button
              key={preset.label}
              size="sm"
              aria-pressed={active}
              variant={active ? "default" : "outline"}
              onClick={() => setValues(preset.values)}
            >
              {preset.label}
            </Button>
          )
        })}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <label key={field.key} className="text-sm text-muted-foreground">
            {field.label}
            <Input
              type="number"
              min={0}
              step="any"
              value={values[field.key].toLocaleString()}
              onChange={(e) =>
                setValues({
                  ...values,
                  [field.key]: Math.max(0, Number(e.target.value)),
                })
              }
              className="mt-1 block w-full rounded-md border bg-background px-3 py-2 text-foreground"
            />
          </label>
        ))}
      </div>

      <div
        className="mt-5 rounded-lg border bg-muted/50 p-4"
        aria-live="polite"
      >
        <dl className="space-y-1">
          {results.map(([label, value]) => (
            <div key={label} className="flex flex-wrap justify-between gap-2">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
