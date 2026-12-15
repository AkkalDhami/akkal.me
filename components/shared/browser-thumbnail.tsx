"use client"

import Image from "next/image"

import { cn } from "@/lib/utils"
import { LockIcon } from "@phosphor-icons/react"

export interface BrowserThumbnailProps {
  /** Screenshot source (static import or URL). */
  src: React.ComponentProps<typeof Image>["src"]
  alt: string
  /** Natural size of the screenshot. Only used for aspect ratio. */
  width?: number
  height?: number
  /** Text shown in the fake address bar. Leave empty for a blank pill. */
  url?: string
  /** Prioritise loading for above-the-fold thumbnails. */
  priority?: boolean
  /** `sizes` hint passed to next/image. */
  sizes?: string
  className?: string
}

export function BrowserThumbnail({
  src,
  alt,
  width = 1892,
  height = 907,
  url,
  priority = false,
  sizes = "(min-width: 42rem) 40vw, 90vw",
  className,
}: BrowserThumbnailProps) {
  return (
    <div
      style={{ containerType: "inline-size" }}
      className={cn(
        "relative aspect-3/2 w-full overflow-hidden",
        "bg-muted",
        "rounded-lg",
        className
      )}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={cn(
            "overflow-hidden bg-white ring-1 ring-black/8",
            "dark:bg-neutral-900 dark:ring-white/10"
          )}
          style={{
            width: "83.333cqw",
            borderRadius: "1cqw",
            boxShadow:
              "0 1.33cqw 4.4cqw -0.6cqw rgba(0,0,0,0.20), 0 0.2cqw 0.6cqw rgba(0,0,0,0.06)",
          }}
        >
          <div
            className={cn(
              "relative flex items-center border-b bg-[#fafaf9]",
              "dark:border-white/10 dark:bg-neutral-900"
            )}
            style={{ height: "2.667cqw", paddingInline: "1.55cqw" }}
            aria-hidden="true"
          >
            <div className="flex items-center" style={{ gap: "0.55cqw" }}>
              <span
                className="rounded-full bg-[#ff5f56]"
                style={{ width: "0.78cqw", height: "0.78cqw" }}
              />
              <span
                className="rounded-full bg-[#ffbd2e]"
                style={{ width: "0.78cqw", height: "0.78cqw" }}
              />
              <span
                className="rounded-full bg-[#27c93f]"
                style={{ width: "0.78cqw", height: "0.78cqw" }}
              />
            </div>

            <div
              className={cn(
                "absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2",
                "items-center justify-center rounded-full bg-[#eeeeec] text-neutral-500",
                "dark:bg-neutral-800 dark:text-neutral-400",
                "flex items-center justify-center gap-3"
              )}
              style={{
                width: "28.9cqw",
                height: "1.56cqw",
                fontSize: "0.85cqw",
                lineHeight: 1,
              }}
            >
              <LockIcon aria-hidden="true" size={18} className="size-1.5" />
              {url}
            </div>
          </div>

          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            sizes={sizes}
            className="block h-auto w-full select-none"
            draggable={false}
          />
        </div>
      </div>
    </div>
  )
}
