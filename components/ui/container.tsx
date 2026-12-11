import { cn } from "cn"
import React from "react"

export function Container({
  children,
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(`animate-fade-in-blur container mx-auto max-w-2xl`, className)}
      {...props}
    >
      {children}
    </section>
  )
}
