import { Kalam } from "next/font/google"
import { CopyButton } from "./copy-button"
import { cn } from "cn"

const kalam = Kalam({ subsets: ["latin"], weight: "400" })

export function Note({ text }: { text: string }) {
  return (
    <div
      className={cn(
        "not-typeset group relative my-6 rounded-lg border border-border bg-card p-4 text-justify font-sans text-lg ring-2 ring-muted/40 trim-both",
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

export function StickyNote({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      role="note"
      className={cn(
        "not-typeset relative my-7 block w-full rounded-lg px-5 py-4",
        kalam.className,
        "bg-card text-foreground",
        "border ring-2 ring-muted/40",
        className
      )}
    >
      <div
        className={cn(
          "not-typeset toc-ignore space-y-4 text-lg leading-snug tracking-wide text-foreground [&_p]:text-lg [&_p]:leading-snug [&_p]:text-foreground",
          `[&_code]:font-tip [&_code]:border-neutral-300 [&_code]:bg-transparent [&_code]:px-1 [&_code]:py-0 [&_code]:font-medium [&_code]:tracking-wider [&_code]:text-foreground [&_code]:italic`,
          `[&_ul]:list-inside [&_ul]:list-disc [&_ul]:pl-2.5`,
          `[&_h3]:font-handwriting [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-foreground`,
          `[&_h4]:font-handwriting [&_h4]:toc-ignore [&_h4]:text-xl [&_h4]:font-semibold [&_h4]:text-foreground`,
          `[&_h5]:font-handwriting [&_h5]:toc-ignore [&_h5]:text-lg [&_h5]:font-semibold [&_h5]:text-foreground`,
          `[&_pre]:my-2 [&_pre]:overflow-x-auto [&_pre]:border-0 [&_pre]:bg-transparent [&_pre]:p-0 [&_pre]:font-mono [&_pre]:text-sm [&_pre]:leading-relaxed [&_pre]:tracking-normal [&_pre]:whitespace-pre`,
          `[&_pre_code]:border-0 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:font-mono [&_pre_code]:text-sm [&_pre_code]:font-normal [&_pre_code]:tracking-normal [&_pre_code]:not-italic`
        )}
      >
        {children}
      </div>
    </div>
  )
}
