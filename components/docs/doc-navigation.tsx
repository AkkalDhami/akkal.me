"use client"

import Link from "next/link"
import type { Route } from "next"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"

export type DocNavigationItem = {
  slug: string
  title: string
}

type DocNavigationProps = {
  previous?: DocNavigationItem
  next?: DocNavigationItem
}

function getDocHref(slug: string): Route {
  return `/docs/${slug.split("/").map(encodeURIComponent).join("/")}` as Route
}

function DocLinkButton({
  doc,
  direction,
  iconOnly = false,
}: {
  doc: DocNavigationItem
  direction: "previous" | "next"
  iconOnly?: boolean
}) {
  const isPrevious = direction === "previous"

  return (
    <Button
      render={<Link href={getDocHref(doc.slug)} />}
      variant="outline"
      size={iconOnly ? "icon-sm" : "default"}
      aria-label={
        iconOnly
          ? `${isPrevious ? "Previous" : "Next"} document: ${doc.title}`
          : undefined
      }
      aria-keyshortcuts={
        iconOnly ? (isPrevious ? "ArrowLeft" : "ArrowRight") : undefined
      }
      title={doc.title}
      className={iconOnly ? undefined : "max-w-[48%]"}
    >
      {isPrevious && <ArrowLeftIcon aria-hidden="true" />}
      {!iconOnly && <span className="min-w-0 truncate">{doc.title}</span>}
      {!isPrevious && <ArrowRightIcon aria-hidden="true" />}
    </Button>
  )
}

export function DocNavigationTop({ previous, next }: DocNavigationProps) {
  const router = useRouter()
  const previousHref = previous ? getDocHref(previous.slug) : undefined
  const nextHref = next ? getDocHref(next.slug) : undefined

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return
      }

      const activeElement = document.activeElement
      if (
        activeElement instanceof HTMLElement &&
        (activeElement.isContentEditable ||
          activeElement.matches(
            "a, button, input, select, textarea, [role='link'], [role='textbox']"
          ))
      ) {
        return
      }

      const href =
        event.key === "ArrowLeft"
          ? previousHref
          : event.key === "ArrowRight"
            ? nextHref
            : undefined

      if (href) {
        event.preventDefault()
        router.push(href)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [nextHref, previousHref, router])

  if (!previous && !next) {
    return null
  }

  return (
    <nav aria-label="Document navigation" className="flex justify-end gap-3">
      {previous && (
        <DocLinkButton doc={previous} direction="previous" iconOnly />
      )}
      {next && <DocLinkButton doc={next} direction="next" iconOnly />}
    </nav>
  )
}

export function DocNavigationBottom({ previous, next }: DocNavigationProps) {
  if (!previous && !next) {
    return null
  }

  return (
    <nav
      aria-label="Previous and next documents"
      className="mt-8 border-t border-border pt-6"
    >
      <div className="flex items-center justify-between gap-4">
        {previous && <DocLinkButton doc={previous} direction="previous" />}
        {next && <DocLinkButton doc={next} direction="next" />}
      </div>
    </nav>
  )
}
