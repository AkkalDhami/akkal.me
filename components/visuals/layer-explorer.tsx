"use client"
import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

import {
  AppWindowIcon,
  TranslateIcon,
  ChatsIcon,
  ArrowsLeftRightIcon,
  PathIcon,
  LinkIcon,
  LightningIcon,
  type Icon,
} from "@phosphor-icons/react"
import { LayerAnimation } from "./layer-animation"

export type Layer = {
  n: 1 | 2 | 3 | 4 | 5 | 6 | 7
  name: string
  unit: string
  header: string | null
  simple: string
  analogy: string
  protocols: string[]
  devices: string
  icon: Icon
  color: string
}

// Ordered top (7) to bottom (1).
export const LAYERS: Layer[] = [
  {
    n: 7,
    name: "Application",
    unit: "Data",
    header: "HTTP",
    icon: AppWindowIcon,
    color: "bg-rose-600",
    simple:
      "Where your apps talk to the network, such as a browser asking for a page.",
    analogy: "You write the letter.",
    protocols: ["HTTP", "DNS", "SMTP"],
    devices: "Computers, phones",
  },
  {
    n: 6,
    name: "Presentation",
    unit: "Data",
    header: "TLS",
    icon: TranslateIcon,
    color: "bg-orange-600",
    simple: "Formats, compresses and encrypts data so both sides can read it.",
    analogy: "You translate it and seal it in a secret code.",
    protocols: ["TLS", "JPEG", "UTF-8"],
    devices: "Software",
  },
  {
    n: 5,
    name: "Session",
    unit: "Data",
    header: null,
    icon: ChatsIcon,
    color: "bg-amber-700",
    simple: "Opens, keeps and closes the conversation between two programs.",
    analogy: "You keep track of which conversation the letter belongs to.",
    protocols: ["RPC", "NetBIOS"],
    devices: "Software",
  },
  {
    n: 4,
    name: "Transport",
    unit: "Segment / datagram",
    header: "TCP",
    icon: ArrowsLeftRightIcon,
    color: "bg-emerald-700",
    simple:
      "Splits data into pieces and uses port numbers. TCP also resends lost pieces; UDP does not.",
    analogy: "You number the pages and ask for a receipt.",
    protocols: ["TCP", "UDP"],
    devices: "Firewalls",
  },
  {
    n: 3,
    name: "Network",
    unit: "Packet",
    header: "IP",
    icon: PathIcon,
    color: "bg-cyan-700",
    simple:
      "Gives each device an IP address and picks a route between networks.",
    analogy: "You write the city and street address.",
    protocols: ["IPv4", "IPv6", "ICMP"],
    devices: "Routers",
  },
  {
    n: 2,
    name: "Data Link",
    unit: "Frame",
    header: "MAC",
    icon: LinkIcon,
    color: "bg-blue-600",
    simple:
      "Moves data one hop on a local network using MAC addresses, and checks for damage.",
    analogy: "The local courier carries it to the next stop.",
    protocols: ["Ethernet", "Wi-Fi (802.11)"],
    devices: "Switches, access points",
  },
  {
    n: 1,
    name: "Physical",
    unit: "Bits",
    header: null,
    icon: LightningIcon,
    color: "bg-violet-600",
    simple: "Sends raw 1s and 0s as electricity, light or radio waves.",
    analogy: "The truck and the road.",
    protocols: ["1000BASE-T", "Fiber", "Radio"],
    devices: "Cables, hubs, repeaters",
  },
]

export function LayerExplorer() {
  const [n, setN] = useState(7)
  const layer = LAYERS.find((l) => l.n === n)!

  return (
    <div className="my-6 grid gap-6 md:grid-cols-[16rem_1fr]">
      <div className="flex flex-col gap-1">
        {LAYERS.map(({ n: id, name, icon: LayerIcon, color }) => (
          <button
            key={id}
            onClick={() => setN(id)}
            aria-pressed={n === id}
            className="relative flex items-center gap-3 rounded-lg border px-3 py-2 text-left text-sm focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {n === id && (
              <motion.span
                layoutId="active-layer"
                className={`absolute inset-0 rounded-lg ${color}`}
              />
            )}
            <span
              className={`relative flex items-center gap-3 ${n === id ? "text-white" : ""}`}
            >
              <LayerIcon size={20} weight={n === id ? "fill" : "regular"} />
              {id}. {name}
            </span>
          </button>
        ))}
      </div>

      <Card>
        <CardContent>
          <AnimatePresence mode="wait">
            <motion.div
              key={n}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-semibold">{layer.name} layer</h2>
              <LayerAnimation n={n} />
              <p>{layer.simple}</p>
              <p className="text-muted-foreground">
                Like sending a letter: {layer.analogy}
              </p>
              <div className="flex flex-wrap gap-2">
                {layer.protocols.map((p) => (
                  <Badge key={p} variant="secondary">
                    {p}
                  </Badge>
                ))}
              </div>
              <p className="text-sm">
                Data unit: <b>{layer.unit}</b>. Found in: {layer.devices}.
              </p>
            </motion.div>
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  )
}
