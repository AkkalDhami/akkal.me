"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import Link from "next/link"

type TocItem = {
  id: string
  level: number
  title: string
}

export function DocTableOfContentsDesktop() {
  const [items, setItems] = useState<TocItem[]>([])
  const [activeId, setActiveId] = useState("")
  const pathname = usePathname()

  useEffect(() => {
    const article = document.getElementById("doc-content")
    if (!article) return

    const headings = Array.from(
      article.querySelectorAll<HTMLElement>("h2[id], h3[id]")
    )

    const seen = new Set<string>()

    headings.forEach((heading) => {
      const base = heading.id
      let id = base
      let n = 1

      while (seen.has(id)) id = `${base}-${n++}`

      seen.add(id)
      heading.id = id
    })

    const tocItems = headings
      .map((heading) => ({
        id: heading.id,
        level: Number(heading.tagName.slice(1)),
        title: heading.textContent?.trim() ?? "",
      }))
      .filter((item) => item.title)

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(tocItems)
    setActiveId(tocItems[0]?.id ?? "")

    const updateActiveHeading = () => {
      const atDocumentEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      const activeHeading = atDocumentEnd
        ? headings.at(-1)
        : [...headings]
            .reverse()
            .find(
              (heading) =>
                heading.getBoundingClientRect().top <=
                Math.max(120, window.innerHeight * 0.3)
            )
      setActiveId(activeHeading?.id ?? tocItems[0]?.id ?? "")
    }

    updateActiveHeading()
    window.addEventListener("scroll", updateActiveHeading, { passive: true })
    window.addEventListener("resize", updateActiveHeading)

    return () => {
      window.removeEventListener("scroll", updateActiveHeading)
      window.removeEventListener("resize", updateActiveHeading)
    }
  }, [pathname])

  if (items.length === 0) return null

  return (
    <nav
      className={cn("hidden lg:block", "pr-4")}
      aria-label="Table of contents"
    >
      <p className="mb-3 px-2 text-xs font-medium tracking-[0.14em] text-muted-primary uppercase">
        On this page
      </p>
      <ol className="space-y-2.5">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={`#${item.id}`}
              aria-current={item.id === activeId ? "location" : undefined}
              className={cn(
                "block truncate px-1 text-sm transition-colors",
                "hover:text-foreground",
                "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                item.id === activeId
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
              style={{
                marginLeft: `${Math.min(item.level - 2, 3) * 0.75}rem`,
              }}
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  )
}
