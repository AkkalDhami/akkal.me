import { ReactNode } from "react"

export function Output({ children }: { children: ReactNode }) {
  return (
    <pre className="not-typeset typeset-scroll animate-fade-in-blur max-w-code my-4 flex gap-2 overflow-x-auto rounded-md bg-muted px-2 font-mono text-muted-foreground [font-variant-ligatures:none] [&_p]:p-2 [&_p]:text-muted-primary">
      {children}
    </pre>
  )
}
