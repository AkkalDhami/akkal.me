"use client"

import type { ComponentProps } from "react"

import type { CopyState } from "@/hooks/use-copy-to-clipboard"
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"
import { cn } from "@/lib/utils"
import { CheckIcon, CopyIcon, XCircleIcon } from "@phosphor-icons/react"

export function CopyStateIcon({
  state,
  docs = false,
}: {
  state: CopyState
  docs: boolean
}) {
  return state === "idle" ? (
    <span key="idle">
      <CopyIcon
        size={16}
        weight="duotone"
        className={cn(
          "transition-all",
          "scale-100 opacity-100",
          docs
            ? "stroke-neutral-400 group-hover/icon:stroke-white"
            : "stroke-muted-foreground group-hover/icon:stroke-primary"
        )}
      />
    </span>
  ) : state === "done" ? (
    <span key="done">
      <CheckIcon
        size={16}
        className={cn(
          "stroke-primary transition-all group-hover:text-primary",
          "scale-100 opacity-100",
          docs
            ? "stroke-white group-hover/icon:stroke-white"
            : "stroke-primary group-hover/icon:stroke-primary"
        )}
      />
    </span>
  ) : state === "error" ? (
    <span key="error">
      <XCircleIcon
        size={16}
        className={cn(
          "stroke-current text-red-500 transition-all",
          "scale-100 opacity-100"
        )}
      />
    </span>
  ) : null
}

export type CopyButtonProps = ComponentProps<"button"> & {
  text: string | (() => string)
  onCopySuccess?: (text: string) => void
  onCopyError?: (error: Error) => void
  children?: React.ReactNode
  docs: boolean
}

export function CopyButton({
  children,
  text,
  onCopySuccess,
  onCopyError,
  onClick,
  className,
  docs,
  ...props
}: CopyButtonProps) {
  const { state, copy } = useCopyToClipboard({
    onCopySuccess,
    onCopyError,
  })

  return (
    <button
      onClick={(e) => {
        copy(text)
        onClick?.(e)
      }}
      disabled={state === "done"}
      className={cn(
        "group/icon absolute right-0 flex cursor-pointer items-center justify-center rounded-md px-1.75 py-1.75 text-muted-foreground transition-[color,box-shadow] outline-none hover:text-primary focus:z-10 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed",
        "duration-100 ease-in-out",
        "hover:bg-muted",
        state === "idle" && "backdrop-blur-2xl",
        state === "done" && "blur-none backdrop-blur-sm",
        className
      )}
      aria-label="Copy"
      {...props}
    >
      <CopyStateIcon state={state} docs={docs} />
      {children}
    </button>
  )
}
