import { cn } from "@/lib/utils"
import { TerminalIcon } from "@phosphor-icons/react"
import Link from "next/link"
import type { Route } from "next"

export function ServercnLogo({
  className,
  href,
}: {
  className?: string
  href?: Route | null
}) {
  const logo = <TerminalIcon className={cn("size-5", className)} />

  if (!href) {
    return logo
  }

  return (
    <Link href={href} className="relative flex items-center justify-center">
      {logo}
    </Link>
  )
}
