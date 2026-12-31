"use client"

import {
  ArrowsSplitIcon,
  CloudIcon,
  HardDrivesIcon,
  LaptopIcon,
  PrinterIcon,
  SignpostIcon,
} from "@phosphor-icons/react"

import { StepFlow } from "./step-flow"

const PARTS = [
  { id: "laptop", name: "Laptop", role: "Your host", icon: LaptopIcon },
  {
    id: "switch",
    name: "Switch",
    role: "Works inside the LAN",
    icon: ArrowsSplitIcon,
  },
  {
    id: "printer",
    name: "Printer",
    role: "Another LAN device",
    icon: PrinterIcon,
  },
  {
    id: "router",
    name: "Router",
    role: "The way out of the LAN",
    icon: SignpostIcon,
  },
  {
    id: "internet",
    name: "Internet",
    role: "Many connected networks",
    icon: CloudIcon,
  },
  {
    id: "server",
    name: "Web server",
    role: "Answers the request",
    icon: HardDrivesIcon,
  },
]

const SCENARIOS = [
  {
    label: "Same network",
    steps: [
      ["laptop", "The printer's IP is on the same network."],
      ["switch", "The switch forwards the frame to the printer's MAC address."],
      ["printer", "The printer receives it. The data never leaves the LAN."],
    ],
  },
  {
    label: "Over the internet",
    steps: [
      ["laptop", "The server's IP is on another network."],
      ["switch", "The frame is addressed to the router's MAC address."],
      [
        "router",
        "The router forwards the packet, usually translating your private IP (NAT).",
      ],
      ["internet", "More routers pass it towards the destination."],
      ["server", "The server receives it and replies."],
    ],
  },
] as const

export function NetworkFlow() {
  return <StepFlow parts={PARTS} scenarios={SCENARIOS} />
}
