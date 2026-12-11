"use client"

import { cn } from "cn"
import React from "react"

type HeadingProps = {
  as?: "h1" | "h2"
  children: React.ReactNode
} & React.ComponentProps<"h1">

export function Heading({
  children,
  as = "h2",
  className,
  ...props
}: HeadingProps) {
  const Tag = as === "h1" ? "h1" : "h2"

  return (
    <Tag
      {...props}
      className={cn(
        "font-heading font-medium tracking-wide trim-both",
        as === "h1" && "text-xl sm:text-2xl",
        as === "h2" && "text-lg sm:text-xl",
        className
      )}
    >
      {children}
    </Tag>
  )
}
