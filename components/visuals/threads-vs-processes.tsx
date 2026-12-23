"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Mode = "processes" | "threads"

const SHARED = ["Code", "Data", "Heap", "Open files"]
const PRIVATE = ["PC and registers", "Stack"]

const SUMMARY: Record<
  Mode,
  { title: string; rows: { label: string; value: string }[] }
> = {
  processes: {
    title: "Two processes",
    rows: [
      {
        label: "Memory",
        value:
          "Separate. Each process has its own copy and cannot see the other's.",
      },
      {
        label: "Talking to each other",
        value: "Needs IPC (pipes, sockets, shared memory). Slower.",
      },
      { label: "Creation and switching", value: "More expensive." },
      { label: "If one crashes", value: "The other keeps running." },
    ],
  },
  threads: {
    title: "One process with threads",
    rows: [
      {
        label: "Memory",
        value: "Shared. All threads see the same code, data, and heap.",
      },
      {
        label: "Talking to each other",
        value: "Just read and write shared variables. Fast, but needs locks.",
      },
      { label: "Creation and switching", value: "Cheaper." },
      {
        label: "If one crashes",
        value: "The whole process dies, with all its threads.",
      },
    ],
  },
}

function Chip({ label, shared }: { label: string; shared: boolean }) {
  return (
    <span
      className={cn(
        "rounded-md border px-2.5 py-1 text-sm",
        shared ? "border-sky-500/40 bg-sky-500/10" : "bg-background"
      )}
    >
      {label}
    </span>
  )
}

export function ThreadsVsProcesses() {
  const [mode, setMode] = useState<Mode>("threads")
  const [count, setCount] = useState(2)
  const summary = SUMMARY[mode]

  return (
    <div className="not-typeset my-8 rounded-xl border bg-card p-4 text-card-foreground sm:p-6">
      <div className="mb-5 flex flex-wrap items-center gap-2" role="tablist">
        <Button
          role="tab"
          aria-selected={mode === "processes"}
          size="sm"
          variant={mode === "processes" ? "default" : "outline"}
          onClick={() => setMode("processes")}
        >
          Two processes
        </Button>
        <Button
          role="tab"
          aria-selected={mode === "threads"}
          size="sm"
          variant={mode === "threads" ? "default" : "outline"}
          onClick={() => setMode("threads")}
        >
          One process, threads
        </Button>
        {mode === "threads" && (
          <span className="ml-auto flex gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={count <= 1}
              onClick={() => setCount(count - 1)}
            >
              Remove thread
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={count >= 4}
              onClick={() => setCount(count + 1)}
            >
              Add thread
            </Button>
          </span>
        )}
      </div>

      {mode === "processes" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {[1, 2].map((n) => (
            <div key={n} className="rounded-lg border-2 bg-muted/30 p-3">
              <p className="mb-2 font-semibold">Process {n}</p>
              <div className="flex flex-wrap gap-2">
                {[...SHARED, ...PRIVATE].map((item) => (
                  <Chip key={item} label={item} shared={false} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border-2 border-primary bg-primary/5 p-3">
          <p className="mb-3 font-semibold">One process</p>

          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Shared by all threads
          </p>
          <div className="mb-4 flex flex-wrap gap-2">
            {SHARED.map((item) => (
              <Chip key={item} label={item} shared />
            ))}
          </div>

          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Private to each thread
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: count }, (_, i) => (
              <div key={i} className="rounded-lg border-2 bg-muted/30 p-3">
                <p className="mb-2 text-sm font-semibold">Thread {i + 1}</p>
                <div className="flex flex-wrap gap-2">
                  {PRIVATE.map((item) => (
                    <Chip key={item} label={item} shared={false} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div
        className="mt-5 rounded-lg border bg-muted/50 p-4"
        aria-live="polite"
      >
        <p className="mb-3 font-semibold">{summary.title}</p>
        <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          {summary.rows.map((row) => (
            <div key={row.label}>
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
