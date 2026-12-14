"use client"

import { cn } from "@/lib/utils"
import { BookOpenIcon } from "@phosphor-icons/react"
import Link from "next/link"
import type { Route } from "next"

export function OpenNotesLogo({
  className,
  href,
}: {
  className?: string
  href?: Route | null
}) {
  const icon = (
    <BookOpenIcon
      size={24}
      color="currentColor"
      strokeWidth={2}
      className={cn("size-5")}
    />
  )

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
