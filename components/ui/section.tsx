import { cn } from "cn"
import React from "react"

export function Section({
  children,
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(`space-y-6 px-4 py-8 sm:py-12`, className)}
      {...props}
    >
      {children}
    </section>
  )
}
