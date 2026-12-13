"use client"

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockLine,
} from "@/components/ui/code-block"
import { cn } from "cn"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"
import type { ReactNode } from "react"

type MDXCodeBlockProps = {
  code: string
  highlightedLines: Array<{ start: number; end: number }>
  icon?: ReactNode
  language: string
  showLineNumbers: boolean
  title?: string
}

export function MDXCodeBlock({
  code,
  highlightedLines,
  icon,
  language,
  showLineNumbers,
  title,
}: MDXCodeBlockProps) {
  const lines = useHighlightedCode(code, language)

  return (
    <figure className="w-full min-w-0 overflow-hidden rounded-lg border bg-background ring-2 ring-muted dark:ring-muted/50">
      {title && (
        <figcaption className="font-code not-typeset flex items-center gap-2 border-b border-neutral-500/10 px-3 py-1.5 text-sm text-muted-foreground">
          {icon}
          <span className="min-w-0 truncate font-mono">{title}</span>
          <CodeBlockActions className="my-0 me-0">
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
        </figcaption>
      )}
      <CodeBlock className="rounded-none border-0 bg-transparent dark:bg-transparent">
        {!title && (
          <CodeBlockActions>
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
        )}
        <CodeBlockContent
          className={cn("max-h-120 scroll-fade p-4")}
          lineNumbers={showLineNumbers}
        >
          {lines.map((line, index) => (
            <CodeBlockLine
              key={index}
              variant={
                highlightedLines.some(
                  ({ start, end }) => index + 1 >= start && index + 1 <= end
                )
                  ? "highlighted"
                  : "default"
              }
              className="before:min-w-5"
            >
              {line}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </figure>
  )
}
