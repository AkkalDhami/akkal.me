import { CopyButton } from "./copy-button"

export function Note({ text }: { text: string }) {
  return (
    <div className="not-typeset group relative my-4 rounded-lg border border-border/50 bg-card p-4 text-justify font-sans text-base trim-both first-letter:mr-2 first-letter:font-serif first-letter:font-light first-letter:[initial-letter:2]">
      {text}

      <CopyButton
        text={text}
        docs={false}
        className={
          "absolute right-1.25 bottom-1.5 opacity-0 duration-200 group-hover:opacity-100"
        }
      />
    </div>
  )
}
