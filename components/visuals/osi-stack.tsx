"use client"

import {
  AppWindowIcon,
  ArrowsLeftRightIcon,
  ChatsIcon,
  FileLockIcon,
  GlobeIcon,
  LinkIcon,
  PlugIcon,
} from "@phosphor-icons/react"
import { useState } from "react"

import { cn } from "@/lib/utils"

const LAYERS = [
  {
    n: 7,
    name: "Application",
    icon: AppWindowIcon,
    job: "Services that apps use",
    examples: "HTTP, DNS, SMTP",
    threat: "Injection, phishing pages",
  },
  {
    n: 6,
    name: "Presentation",
    icon: FileLockIcon,
    job: "Format, compress, encrypt",
    examples: "JSON, JPEG, TLS (often placed here)",
    threat: "Weak encryption",
  },
  {
    n: 5,
    name: "Session",
    icon: ChatsIcon,
    job: "Open and manage conversations",
    examples: "RPC, NetBIOS",
    threat: "Session hijacking",
  },
  {
    n: 4,
    name: "Transport",
    icon: ArrowsLeftRightIcon,
    job: "Deliver between processes",
    examples: "TCP, UDP, ports",
    threat: "SYN flood, port scanning",
  },
  {
    n: 3,
    name: "Network",
    icon: GlobeIcon,
    job: "Route between networks",
    examples: "IP, ICMP, routers",
    threat: "IP spoofing",
  },
  {
    n: 2,
    name: "Data Link",
    icon: LinkIcon,
    job: "Deliver on the local link",
    examples: "Ethernet, MAC, switches",
    threat: "ARP spoofing",
  },
  {
    n: 1,
    name: "Physical",
    icon: PlugIcon,
    job: "Send bits as signals",
    examples: "Cables, radio",
    threat: "Cable tapping, jamming",
  },
]

export function OsiStack() {
  const [open, setOpen] = useState(7)

  return (
    <div className="not-typeset my-8 space-y-2">
      {LAYERS.map((layer) => {
        const active = open === layer.n

        return (
          <button
            key={layer.n}
            type="button"
            aria-expanded={active}
            onClick={() => setOpen(layer.n)}
            className={cn(
              "w-full rounded-lg border-2 p-3 text-left",
              active ? "border-primary bg-primary/10" : "border-border bg-card"
            )}
          >
            <span className="flex items-center gap-3 font-medium">
              <layer.icon aria-hidden size={24} weight="duotone" />
              {layer.n}. {layer.name}
            </span>
            {active && (
              <span className="mt-2 block space-y-1 text-sm">
                <span className="block">{layer.job}</span>
                <span className="block text-muted-foreground">
                  Examples: {layer.examples}
                </span>
                <span className="block text-muted-foreground">
                  Threats: {layer.threat}
                </span>
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
