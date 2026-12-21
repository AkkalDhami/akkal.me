"use client"

import Link from "next/link"
import type { Route } from "next"
import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import {
  ArticleIcon,
  TreeStructureIcon,
  BookOpenTextIcon,
  DesktopIcon,
  NetworkIcon,
} from "@phosphor-icons/react"
import { AnimatePresence, motion } from "motion/react"
import {
  ChevronsUpDownIcon,
  type ChevronsUpDownIconHandle,
} from "@/components/ui/chevrons-up-down-icon"
import type { DocSectionType } from "@/lib/docs"
import { SubHeading } from "@/components/ui/sub-heading"
import { cn } from "cn"

export function DocsSectionAccordion({
  children,
  count,
  description,
  href,
  label,
  section,
  open: initialOpen = false,
}: {
  children: ReactNode
  count: number
  description?: string
  href?: Route
  label: string
  section: DocSectionType
  open?: boolean
}) {
  const [open, setOpen] = useState(initialOpen)
  const contentId = useId()
  const iconRef = useRef<ChevronsUpDownIconHandle>(null)
  const sectionIcon =
    section === "networking" ? (
      <NetworkIcon className="size-4" weight="duotone" />
    ) : section === "writing" ? (
      <ArticleIcon className="size-4" weight="duotone" />
    ) : section === "os" ? (
      <DesktopIcon className="size-4" weight="duotone" />
    ) : section === "system-design" ? (
      <TreeStructureIcon className="size-4" weight="duotone" />
    ) : (
      <BookOpenTextIcon />
    )

  useEffect(() => {
    if (open) {
      iconRef.current?.startAnimation()
    } else {
      iconRef.current?.stopAnimation()
    }
  }, [open])

  return (
    <section aria-labelledby={`docs-${section}`} className="space-y-2">
      <div
        onClick={() => setOpen((isOpen) => !isOpen)}
        aria-label={`${open ? "Hide" : "Show"} ${label} topics`}
        aria-expanded={open}
        aria-controls={contentId}
        role="button"
        className="flex w-full cursor-pointer items-start gap-3 select-none"
      >
        <div className="flex w-full items-start gap-3">
          {href ? (
            <div className="space-y-1">
              <Link
                href={href}
                className="group flex w-auto items-center gap-2"
              >
                <div className="borderr sm:flexx hidden size-7 shrink-0 items-center justify-center rounded-sm bg-muted text-muted-foreground">
                  {sectionIcon}
                </div>
                <SubHeading
                  as="h3"
                  id={`docs-${section}`}
                  className="w-full max-w-full underline-offset-4 group-hover:underline"
                >
                  {label}
                </SubHeading>
              </Link>
              {description && (
                <SubHeading as="p" className="mt-3 line-clamp-1 min-w-0">
                  {description}
                </SubHeading>
              )}
            </div>
          ) : (
            <div className="ms-3 flex w-full min-w-0 flex-1 items-start gap-3">
              <div className="min-w-0 flex-1 space-y-1">
                <SubHeading
                  as="h3"
                  id={`docs-${section}`}
                  className="w-full max-w-full"
                >
                  {label}
                </SubHeading>
                {description && (
                  <SubHeading as="p" className="line-clamp-1">
                    {description}
                  </SubHeading>
                )}
              </div>
            </div>
          )}
        </div>

        {count > 0 && (
          <button
            type="button"
            aria-label={`${open ? "Hide" : "Show"} ${label} topics`}
            aria-expanded={open}
            aria-controls={contentId}
            // onClick={() => setOpen((isOpen) => !isOpen)}
            className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors group-hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <ChevronsUpDownIcon
              ref={iconRef}
              duration={0.2}
              className="size-5 transition-colors group-hover:text-primary"
            />
          </button>
        )}
      </div>
      {count > 0 && (
        <div id={contentId} className="ps-0">
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="topics"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                {children}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </section>
  )
}

export function DocsFolderAccordion({
  children,
  description,
  expandable,
  href,
  label,
  className,
}: {
  children?: ReactNode
  description?: string
  className?: string
  expandable: boolean
  href?: Route
  label: string
}) {
  const [open, setOpen] = useState(false)
  const contentId = useId()
  const iconRef = useRef<ChevronsUpDownIconHandle>(null)

  useEffect(() => {
    if (open) {
      iconRef.current?.startAnimation()
    } else {
      iconRef.current?.stopAnimation()
    }
  }, [open])

  return (
    <div className={cn("space-y-5 ps-0 select-none sm:ps-0", className)}>
      <div
        onClick={() => setOpen((isOpen) => !isOpen)}
        aria-label={`${open ? "Hide" : "Show"} ${label} topics`}
        aria-expanded={open}
        aria-controls={contentId}
        role="button"
        className="group flex cursor-pointer items-start gap-3"
      >
        {href ? (
          <div className="flex w-full flex-col gap-2">
            <Link
              href={href}
              className="space-y-3 py-2 underline-offset-4 hover:underline"
            >
              <SubHeading
                as="h3"
                className="text-foreground group-hover:text-primary"
              >
                {label}
              </SubHeading>
            </Link>
            {description && <SubHeading as="p">{description}</SubHeading>}
          </div>
        ) : (
          <div className="flex-1 space-y-5 py-2">
            <SubHeading as="h3" className="text-foreground">
              {label}
            </SubHeading>
            {description && <SubHeading as="p">{description}</SubHeading>}
          </div>
        )}
        {expandable && (
          <button
            type="button"
            aria-label={`${open ? "Hide" : "Show"} ${label} topics`}
            aria-expanded={open}
            aria-controls={contentId}
            // onClick={() => setOpen((isOpen) => !isOpen)}
            className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors group-hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <ChevronsUpDownIcon
              ref={iconRef}
              duration={0.2}
              className="size-5 transition-colors group-hover:text-primary"
            />
          </button>
        )}
      </div>
      {expandable && (
        <div id={contentId}>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="space-y-3 overflow-hidden ps-0 sm:ps-0"
              >
                {children}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
