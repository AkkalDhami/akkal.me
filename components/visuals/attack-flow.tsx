"use client"

import {
  DatabaseIcon,
  ShieldCheckIcon,
  UserIcon,
  WarningIcon,
} from "@phosphor-icons/react"

import { StepFlow } from "./step-flow"

const PARTS = [
  { id: "attacker", name: "Attacker", role: "The threat", icon: WarningIcon },
  { id: "user", name: "User", role: "Can be tricked", icon: UserIcon },
  {
    id: "defence",
    name: "Defences",
    role: "Controls that stop or detect",
    icon: ShieldCheckIcon,
  },
  {
    id: "system",
    name: "System and data",
    role: "What needs protecting",
    icon: DatabaseIcon,
  },
]

const SCENARIOS = [
  {
    label: "Phishing",
    steps: [
      ["attacker", "A fake login link is sent by email."],
      ["user", "The user is rushed and enters a password."],
      [
        "defence",
        "Phishing-resistant MFA, such as a passkey, will not work on the fake site.",
      ],
      ["system", "The account stays protected."],
    ],
  },
  {
    label: "Password spraying",
    steps: [
      ["attacker", "One common password is tried on many accounts."],
      [
        "defence",
        "Monitoring notices failures across many accounts and alerts.",
      ],
      ["defence", "MFA blocks a login even when the password is right."],
      ["system", "The team resets exposed passwords."],
    ],
  },
  {
    label: "Ransomware",
    steps: [
      ["attacker", "A malicious attachment is sent."],
      ["user", "The user opens it and the malware runs."],
      ["system", "Files are encrypted."],
      ["defence", "The team isolates the machine and restores clean backups."],
    ],
  },
] as const

export function AttackFlow() {
  return <StepFlow parts={PARTS} scenarios={SCENARIOS} />
}
