"use client"

import { AnimatePresence, motion } from "motion/react"
import { useEffect, useId, useState } from "react"

type TocItem = {
  id: string
  level: number
  title: string
}

export function DocTableOfContents() {
  const [items, setItems] = useState<TocItem[]>([])
  const [activeId, setActiveId] = useState("")
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const titleId = useId()

  useEffect(() => {
    const article = document.getElementById("doc-content")
    if (!article) {
      return
    }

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

    let frame = 0
    const initialFrame = requestAnimationFrame(() => {
      setItems(tocItems)
      setActiveId(tocItems[0]?.id ?? "")
    })
    const updateActiveHeading = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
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
      })
    }

    updateActiveHeading()
    window.addEventListener("scroll", updateActiveHeading, { passive: true })
    window.addEventListener("resize", updateActiveHeading)

    return () => {
      cancelAnimationFrame(initialFrame)
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", updateActiveHeading)
      window.removeEventListener("resize", updateActiveHeading)
    }
  }, [])

  useEffect(() => {
    if (!open) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open])

  const activeItem = items.find((item) => item.id === activeId) ?? items[0]
  if (!activeItem) {
    return null
  }

  const activeIndex = items.findIndex((item) => item.id === activeItem.id)
  const progress = (activeIndex + 1) / items.length

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-8 z-50 flex max-w-[calc(100vw-2rem)] flex-col items-center gap-2 lg:hidden">
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id={menuId}
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 6, filter: "blur(5px)" }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="pointer-events-auto w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border/70 bg-muted/70 p-3 shadow-lg shadow-black/5 backdrop-blur-xl"
          >
            <p
              id={titleId}
              className="mb-2 px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase"
            >
              On this page
            </p>
            <ol className="max-h-[min(50vh,24rem)] scroll-fade-y scrollbar-none scrollbar-gutter-auto space-y-0.5 overflow-y-auto">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={
                      item.id === activeItem.id ? "location" : undefined
                    }
                    onClick={() => {
                      setActiveId(item.id)
                      setOpen(false)
                    }}
                    className={`block truncate rounded-md py-1.5 pr-2 pl-2 text-sm transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                      item.id === activeItem.id
                        ? "text-foreground"
                        : "text-muted-foreground"
                    }`}
                    style={{
                      marginLeft: `${Math.min(item.level - 2, 3) * 0.75}rem`,
                    }}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </motion.nav>
        )}
      </AnimatePresence>

      <button
        type="button"
        aria-label={`${open ? "Close" : "Open"} table of contents`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="pointer-events-auto flex h-10 w-72 max-w-full items-center gap-3 rounded-full border border-border/70 bg-muted/80 py-2 pr-1.5 pl-3 text-left shadow-md shadow-black/5 backdrop-blur-xl transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <span
          aria-hidden="true"
          className="size-2 shrink-0 rounded-full bg-foreground/80"
        />
        <span className="min-w-0 flex-1 overflow-hidden text-sm font-medium">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={activeItem.id}
              initial={{ opacity: 0, filter: "blur(4px)", y: 2 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(3px)", y: -2 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="block truncate"
            >
              {activeItem.title}
            </motion.span>
          </AnimatePresence>
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-7 shrink-0 -rotate-90"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="2.5"
          />
          <motion.circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 9}
            animate={{
              strokeDashoffset: 2 * Math.PI * 9 * (1 - progress),
            }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          />
        </svg>
      </button>
    </div>
  )
}
