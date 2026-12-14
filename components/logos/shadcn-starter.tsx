"use client"

import { cn } from "@/lib/utils"
import Link from "next/link"
import type { Route } from "next"
import { getIconForLanguageExtension } from "@/components/docs/icons"

export function ShadcnStarterLogo({
  className,
  href,
  // size = "default",
}: {
  className?: string
  href?: Route | null
  size?: "default" | "lg"
}) {
  const icon = getIconForLanguageExtension({
    name: "shadcn",
  })

  if (!href) {
    return icon
  }

  return (
    <Link
      href={href}
      className={cn(
        "relative isolate flex items-center gap-2 font-medium",

        className
      )}
    >
      {icon}
    </Link>
  )
}
