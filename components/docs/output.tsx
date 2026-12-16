"use client"

import { ReactNode } from "react"

export function Output({ children }: { children: ReactNode }) {
  return (
    <pre className="not-typeset typeset-scroll animate-fade-in-blur my-4 flex gap-2 overflow-x-auto rounded-md border px-3 py-2 font-mono text-muted-foreground ring-2 ring-muted [font-variant-ligatures:none] dark:ring-muted/50 [&_p]:p-2 [&_p]:text-muted-primary">
      {children}
    </pre>
  )
}
