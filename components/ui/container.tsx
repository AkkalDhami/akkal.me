import { cn } from "cn"
import React from "react"

export function Container({
  children,
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        `container mx-auto max-w-2xl animate-fade-in-blur`,
        className
      )}
      {...props}
    >
      {children}
    </section>
  )
}
