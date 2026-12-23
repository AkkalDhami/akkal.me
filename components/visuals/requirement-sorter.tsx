"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Kind = "functional" | "non-functional"

const ITEMS: { text: string; answer: Kind; why: string }[] = [
  {
    text: "A rider can request a ride to a destination.",
    answer: "functional",
    why: "It is an action the system performs for the user.",
  },
  {
    text: "Matching a rider to a driver finishes within 5 seconds for 99 percent of requests.",
    answer: "non-functional",
    why: "It says how fast, with a number and a percentile.",
  },
  {
    text: "A driver can accept or reject a ride request.",
    answer: "functional",
    why: "It is a feature with a clear action.",
  },
  {
    text: "The service is available 99.95 percent of the time.",
    answer: "non-functional",
    why: "It is a quality bar for the whole system, measured in uptime.",
  },
  {
    text: "A rider can see the driver's live location on a map.",
    answer: "functional",
    why: "It is a visible feature. How fresh the location is would be the non-functional part.",
  },
  {
    text: "A completed payment is never lost and never charged twice.",
    answer: "non-functional",
    why: "It is a guarantee about correctness and durability, not a new feature.",
  },
  {
    text: "A rider can rate a driver after the trip.",
    answer: "functional",
    why: "It is a user action that the system must support.",
  },
  {
    text: "The system handles 5,000 ride requests per second at peak.",
    answer: "non-functional",
    why: "It is a scale target. A number and a unit usually mean non-functional.",
  },
]

const CHOICES: { kind: Kind; label: string }[] = [
  { kind: "functional", label: "Functional" },
  { kind: "non-functional", label: "Non-functional" },
]

export function RequirementSorter() {
  const [answers, setAnswers] = useState<Record<number, Kind>>({})

  const answered = Object.keys(answers).length
  const correct = ITEMS.filter(
    (item, index) => answers[index] === item.answer
  ).length
  const done = answered === ITEMS.length

  function choose(index: number, kind: Kind) {
    setAnswers((previous) =>
      previous[index] ? previous : { ...previous, [index]: kind }
    )
  }

  return (
    <div className="not-typeset my-8 rounded-xl border bg-card p-4 text-card-foreground sm:p-6">
      <div className="space-y-2">
        {ITEMS.map((item, index) => {
          const picked = answers[index]
          const state = !picked
            ? "border-border bg-muted/30"
            : picked === item.answer
              ? "border-primary bg-primary/10"
              : "border-destructive bg-destructive/10"

          return (
            <div
              key={item.text}
              className={cn("rounded-lg border-2 p-3", state)}
            >
              <p className="text-sm font-medium">
                {index + 1}. {item.text}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {CHOICES.map((choice) => (
                  <Button
                    key={choice.kind}
                    size="sm"
                    variant={picked === choice.kind ? "default" : "outline"}
                    aria-pressed={picked === choice.kind}
                    disabled={Boolean(picked)}
                    onClick={() => choose(index, choice.kind)}
                  >
                    {choice.label}
                  </Button>
                ))}
              </div>
              {picked && (
                <p className="mt-2 text-sm text-muted-foreground">
                  {picked === item.answer ? "Correct. " : "Not quite. "}
                  {item.why}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <div
        className="mt-5 rounded-lg border bg-muted/50 p-4"
        aria-live="polite"
      >
        <p className="text-sm text-muted-foreground">
          Answered {answered} of {ITEMS.length}
        </p>
        <p className="mt-1 font-medium">
          {done
            ? `You got ${correct} of ${ITEMS.length} right. A verb is usually functional. An adjective or a number is usually non-functional.`
            : "Pick one answer for each statement."}
        </p>
      </div>

      <div className="mt-4 flex gap-2">
        <Button
          variant="outline"
          onClick={() => setAnswers({})}
          disabled={answered === 0}
        >
          Reset
        </Button>
      </div>
    </div>
  )
}
