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
        "font-heading font-medium trim-both",
        as === "h1" && "text-2xl tracking-wide",
        as === "h2" && "text-xl",
        className
      )}
    >
      {children}
    </Tag>
  )
}
