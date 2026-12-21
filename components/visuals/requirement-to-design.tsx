"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const STEPS = [
  { label: "Requirement", question: "What do people need?" },
  {
    label: "Boundaries",
    question: "What is inside the system and what is outside?",
  },
  { label: "Guarantees", question: "What do we promise, and how well?" },
  {
    label: "Trade-offs",
    question: "What do we give up to keep those promises?",
  },
  { label: "Technology", question: "Which tools fit the decisions above?" },
]

const SCENARIOS = [
  {
    name: "Photo sharing",
    captions: [
      "Requirement: 'Users can share photos with friends.' It is fuzzy. It does not say how many users, how fast, or what happens when something fails.",
      "Inside: upload service, photo storage, feed service. Outside: the phone camera and the push notification provider. We must plan for the outside parts to fail.",
      "Promise: an uploaded photo is never lost. A friend's feed loads in under 500 ms. New photos may show up a few seconds late.",
      "Never losing a photo means keeping extra copies, which costs money. A fast feed means building it ahead of time, so it can be slightly old.",
      "Now pick tools: object storage for photos, a cache for feeds, and a queue to deliver new photos to friends. Each tool answers a decision above.",
    ],
  },
  {
    name: "Ticket booking",
    captions: [
      "Requirement: 'Users can book a seat for a show.' It does not say what happens when two people want the same seat.",
      "Inside: booking service, seat inventory, order records. Outside: the card payment provider and the email service.",
      "Promise: a seat is never sold twice. A paid booking is never lost. During a big sale, pages may be a little slower.",
      "Never selling a seat twice needs locks or transactions, which slow busy sales. A waiting room protects the database, but users must wait.",
      "Now pick tools: a relational database with transactions for seats, and a queue to absorb the sale rush.",
    ],
  },
]

export function RequirementToDesign() {
  const [scenario, setScenario] = useState(0)
  const [step, setStep] = useState(0)

  const current = SCENARIOS[scenario]
  const isLast = step === STEPS.length - 1

  function pickScenario(index: number) {
    setScenario(index)
    setStep(0)
  }

  return (
    <div className="not-typeset my-8 rounded-xl border bg-card p-4 text-card-foreground sm:p-6">
      <div
        role="tablist"
        aria-label="Scenario"
        className="flex flex-wrap gap-2"
      >
        {SCENARIOS.map((item, index) => (
          <Button
            key={item.name}
            role="tab"
            aria-selected={index === scenario}
            size="sm"
            variant={index === scenario ? "default" : "outline"}
            onClick={() => pickScenario(index)}
          >
            {item.name}
          </Button>
        ))}
      </div>

      <div className="mt-5 space-y-2">
        {STEPS.map((item, index) => (
          <div
            key={item.label}
            className={cn(
              "rounded-lg border-2 p-3",
              index === step
                ? "border-primary bg-primary/10"
                : "border-border bg-muted/30"
            )}
          >
            <p className="text-sm font-medium">
              {index + 1}. {item.label}
            </p>
            <p className="text-sm text-muted-foreground">{item.question}</p>
          </div>
        ))}
      </div>

      <div
        className="mt-5 rounded-lg border bg-muted/50 p-4"
        aria-live="polite"
      >
        <p className="text-sm text-muted-foreground">
          Step {step + 1} of {STEPS.length}
        </p>
        <p className="mt-1 font-medium">{current.captions[step]}</p>
      </div>

      <div className="mt-4 flex gap-2">
        <Button
          variant={isLast ? "outline" : "default"}
          onClick={() => setStep(isLast ? 0 : step + 1)}
        >
          {isLast ? "Replay" : "Next step"}
        </Button>
        <Button
          variant="outline"
          onClick={() => setStep(step - 1)}
          disabled={step === 0}
        >
          Back
        </Button>
      </div>
    </div>
  )
}
