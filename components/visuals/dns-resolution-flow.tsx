"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const PARTS = [
  { id: "client", name: "Browser / OS", role: "Checks its own cache first" },
  {
    id: "resolver",
    name: "Recursive resolver",
    role: "Does the legwork, keeps a cache",
  },
  { id: "root", name: "Root server", role: "Knows the TLD servers" },
  {
    id: "tld",
    name: "TLD server (.com)",
    role: "Knows each domain's nameservers",
  },
  { id: "auth", name: "Authoritative server", role: "Holds the real records" },
]

const SCENARIOS = {
  cold: {
    label: "Nothing cached",
    steps: [
      ["client", "Browser and OS caches are empty."],
      [
        "resolver",
        "You to resolver: what is the IP of google.com? (recursive query)",
      ],
      [
        "root",
        "Resolver to root: who handles .com? Root replies with a referral.",
      ],
      [
        "tld",
        "Resolver to .com: who handles google.com? TLD replies with its nameservers.",
      ],
      [
        "auth",
        "Resolver to authoritative: what is the IP? It replies 142.250.x.x.",
      ],
      ["resolver", "Resolver caches the answer for the TTL."],
      ["client", "Browser gets the IP and can start the TCP handshake."],
    ],
  },
  warm: {
    label: "Resolver has it",
    steps: [
      ["client", "Browser and OS caches are empty."],
      [
        "resolver",
        "Resolver already has a fresh answer. Root, TLD and authoritative are skipped.",
      ],
      ["client", "Browser gets the IP quickly."],
    ],
  },
  local: {
    label: "Browser has it",
    steps: [
      [
        "client",
        "The browser cache has a fresh answer. No DNS query leaves your machine.",
      ],
    ],
  },
} as const

type Key = keyof typeof SCENARIOS

export function DnsResolutionFlow() {
  const [key, setKey] = useState<Key>("cold")
  const [step, setStep] = useState(0)
  const steps = SCENARIOS[key].steps
  const [active, caption] = steps[step]
  const last = step === steps.length - 1

  return (
    <div className="not-typeset my-8 rounded-xl border bg-card p-4 text-card-foreground sm:p-6">
      <div role="tablist" className="mb-4 flex flex-wrap gap-2">
        {(Object.keys(SCENARIOS) as Key[]).map((k) => (
          <Button
            key={k}
            size="sm"
            role="tab"
            aria-selected={k === key}
            variant={k === key ? "default" : "outline"}
            onClick={() => {
              setKey(k)
              setStep(0)
            }}
          >
            {SCENARIOS[k].label}
          </Button>
        ))}
      </div>

      <div className="space-y-2">
        {PARTS.map((part) => (
          <div
            key={part.id}
            className={cn(
              "rounded-lg border-2 p-3",
              part.id === active
                ? "border-primary bg-primary/10"
                : "border-border bg-muted/30"
            )}
          >
            <p className="font-medium">{part.name}</p>
            <p className="text-sm text-muted-foreground">{part.role}</p>
          </div>
        ))}
      </div>

      <div
        className="mt-5 rounded-lg border bg-muted/50 p-4"
        aria-live="polite"
      >
        <p className="text-sm text-muted-foreground">
          Step {step + 1} of {steps.length}
        </p>
        <p className="font-medium">{caption}</p>
      </div>

      <div className="mt-4 flex gap-2">
        <Button
          variant="outline"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}
        >
          Back
        </Button>
        <Button
          variant={last ? "outline" : "default"}
          onClick={() => setStep(last ? 0 : step + 1)}
        >
          {last ? "Replay" : "Next step"}
        </Button>
      </div>
    </div>
  )
}
