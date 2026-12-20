import { Kalam } from "next/font/google"
import { CopyButton } from "./copy-button"
import { cn } from "cn"

const kalam = Kalam({ subsets: ["latin"], weight: "400" })

export function Note({ text }: { text: string }) {
  return (
    <div
      className={cn(
        "not-typeset group relative my-6 rounded-lg border border-border/50 bg-card p-4 text-justify font-sans text-lg trim-both",
        // "first-letter:font-seriff first-letter:mr-2 first-letter:font-light first-letter:[initial-letter:2]",
        "tracking-wide",
        kalam.className
      )}
    >
      {text}

      <CopyButton
        text={text}
        className={
          "absolute right-1.25 bottom-1.5 p-1.5 opacity-0 duration-200 group-hover:opacity-100"
        }
      />
    </div>
  )
}
