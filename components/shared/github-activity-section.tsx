"use client"

import { useState } from "react"
import { GitHubActivity } from "@/components/ui/github-activity"
import { cn } from "@/lib/utils"

const YEARS = [2026, 2025, 2024]

export function GitHubActivitySection({
  username = "akkaldhami",
}: {
  username?: string
}) {
  const [year, setYear] = useState(YEARS[0])

  return (
    <div className="space-y-4">
      <div
        className="flex items-center gap-2"
        role="group"
        aria-label="Select year"
      >
        {YEARS.map((y) => (
          <button
            key={y}
            type="button"
            onClick={() => setYear(y)}
            aria-pressed={year === y}
            className={cn(
              `transition-color inline-flex items-center justify-center rounded-full border px-2 py-1 text-xs font-medium`,
              year === y
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {y}
          </button>
        ))}
      </div>
      <GitHubActivity
        username={username}
        year={year}
        showMonths
        months={12}
        playable
      />
    </div>
  )
}
