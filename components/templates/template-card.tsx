"use client"

import Image from "next/image"
import Link from "next/link"
import type { Route } from "next"
import { GithubLogoIcon, LinkIcon } from "@phosphor-icons/react/ssr"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  ChevronsUpDownIcon,
  type ChevronsUpDownIconHandle,
} from "@/components/ui/chevrons-up-down-icon"
import { SubHeading } from "@/components/ui/sub-heading"
import { TechStack } from "@/components/shared/tech-stack"
import type { ITemplate } from "@/components/templates/template-section"

export function TemplateCard({
  template,
  variant = "default",
}: {
  template: ITemplate
  variant?: "default" | "compact"
}) {
  if (variant === "compact") {
    return <CompactTemplateCard template={template} />
  }

  const { description, thumbnail, title } = template
  const { technologies } = template

  return (
    <article className="my-5 first:mt-0">
      {thumbnail && <TemplatePreview template={template} />}

      <div className="space-y-5 pt-5">
        <SubHeading as="h3" className="truncate">
          {title}
        </SubHeading>
        <SubHeading>{description}</SubHeading>
        {technologies.length > 0 && (
          <TechStack
            technologies={technologies}
            variant="badges"
            label={`${title} technologies`}
          />
        )}
        <TemplateActions template={template} />
      </div>
    </article>
  )
}

function CompactTemplateCard({ template }: { template: ITemplate }) {
  const { description, thumbnail, title } = template
  const [open, setOpen] = useState(false)
  const contentId = useId()
  const iconRef = useRef<ChevronsUpDownIconHandle>(null)
  const shouldReduceMotion = useReducedMotion()
  const duration = shouldReduceMotion ? 0 : 0.25

  useEffect(() => {
    if (open) {
      iconRef.current?.startAnimation()
    } else {
      iconRef.current?.stopAnimation()
    }
  }, [open])

  return (
    <article className="overflow-hidden">
      <div className="flex items-center gap-3 py-1">
        <SubHeading as="h3" className="min-w-0 flex-1">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={contentId}
            onClick={() => setOpen((isOpen) => !isOpen)}
            className="group flex w-full min-w-0 items-center gap-3 rounded-md text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:gap-4"
          >
            {thumbnail ? (
              <span className="relative size-8 shrink-0 overflow-hidden rounded-md border">
                <Image
                  src={thumbnail}
                  alt=""
                  fill
                  sizes="2rem"
                  className="object-cover"
                />
              </span>
            ) : (
              <span className="size-8 shrink-0 rounded-md bg-primary" />
            )}
            <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
              <span className="truncate font-medium text-foreground group-hover:text-primary">
                {title}
              </span>
              <span aria-hidden="true" className="text-muted-foreground/50">
                ·
              </span>
              <span className="line-clamp-1 min-w-0 flex-1 text-base font-normal text-muted-foreground">
                {description}
              </span>
            </span>
          </button>
        </SubHeading>
        {template.liveUrl && (
          <Button
            render={
              <Link
                href={template.liveUrl as Route}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            size="icon-sm"
            variant="ghost"
            className={
              "text-muted-primary hover:bg-transparent dark:hover:bg-transparent"
            }
            aria-label={`Visit ${title} live site`}
          >
            <LinkIcon aria-hidden="true" size={16} weight="duotone" />
          </Button>
        )}
        <button
          type="button"
          aria-label={`${open ? "Hide" : "Show"} ${title} details`}
          aria-expanded={open}
          aria-controls={contentId}
          onClick={() => setOpen((isOpen) => !isOpen)}
          className="flex size-4 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <ChevronsUpDownIcon
            ref={iconRef}
            duration={shouldReduceMotion ? 0 : 0.2}
            className="size-4"
          />
        </button>
      </div>

      <div id={contentId}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="template-details"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration, ease: "easeInOut" }}
              className="mt-2 overflow-hidden"
            >
              <div className="space-y-5 pb-3 sm:pb-4">
                {thumbnail && <TemplatePreview template={template} />}
                <SubHeading as="p">{description}</SubHeading>
                {template.technologies.length > 0 && (
                  <TechStack
                    technologies={template.technologies}
                    variant="badges"
                    label={`${title} technologies`}
                  />
                )}
                <TemplateActions template={template} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  )
}

function TemplatePreview({ template }: { template: ITemplate }) {
  const preview = (
    <div className="relative aspect-video overflow-hidden rounded-lg border">
      <Image
        src={template.thumbnail}
        alt={`${template.title} preview`}
        fill
        sizes="(max-width: 42rem) 100vw, 42rem"
        className="object-cover"
      />
    </div>
  )

  if (!template.liveUrl) {
    return preview
  }

  return (
    <Link
      href={template.liveUrl as Route}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${template.title} live site`}
      className="block"
    >
      {preview}
    </Link>
  )
}

function TemplateActions({ template }: { template: ITemplate }) {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-3">
      {template.liveUrl && (
        <Button
          render={
            <Link
              href={template.liveUrl as Route}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
          size="sm"

          aria-label={`Visit ${template.title} live site`}
        >
          Live site
          <LinkIcon aria-hidden="true" size={16} weight="duotone" />
        </Button>
      )}
      {template.githubUrl && (
        <Button
          render={
            <Link
              href={template.githubUrl as Route}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
          variant="outline"
          size="sm"
        >
          Repository
          <GithubLogoIcon aria-hidden="true" size={16} weight="duotone" />
        </Button>
      )}
    </div>
  )
}
