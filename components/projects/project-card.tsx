"use client"

import Image from "next/image"
import Link from "next/link"
import type { Route } from "next"
import {
  ArrowUpRightIcon,
  GithubLogoIcon,
  LinkIcon,
} from "@phosphor-icons/react/ssr"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { TechStack } from "@/components/shared/tech-stack"
import { SubHeading } from "@/components/ui/sub-heading"
import { NepuiLogo } from "@/components/logos/nepui"
import { OpenNotesLogo } from "@/components/logos/opennotes"
import { ServercnLogo } from "@/components/logos/servercn"
import { ShadcnStarterLogo } from "@/components/logos/shadcn-starter"
import {
  ChevronsUpDownIcon,
  type ChevronsUpDownIconHandle,
} from "@/components/ui/chevrons-up-down-icon"
import { cn } from "cn"

type ProjectCardProps = {
  href: Route
  title: string
  description: string
  image?: string
  liveUrl?: string
  githubUrl?: string
  technologies?: string[]
  slug: string
  variant?: "default" | "compact"
}

function ProjectLogo({ slug }: { slug: string }) {
  let logo
  switch (slug) {
    case "nepui":
      logo = <NepuiLogo href={null} />
      break
    case "opennotes":
      logo = <OpenNotesLogo href={null} />
      break
    case "servercn":
      logo = <ServercnLogo href={null} />
      break
    case "shadcn-starter":
      logo = <ShadcnStarterLogo href={null} />
      break
    default:
      return null
  }

  return (
    <span
      aria-hidden="true"
      className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground"
    >
      {logo}
    </span>
  )
}

export function ProjectCard({
  href,
  title,
  description,
  image,
  liveUrl,
  githubUrl,
  slug,
  technologies = [],
  variant = "default",
}: ProjectCardProps) {
  if (variant === "compact") {
    return (
      <CompactProjectCard
        href={href}
        title={title}
        description={description}
        image={image}
        liveUrl={liveUrl}
        githubUrl={githubUrl}
        slug={slug}
        technologies={technologies}
      />
    )
  }

  return (
    <article className={cn("my-5 first:mt-0")}>
      {image && (
        <Link
          href={href}
          aria-label={`View ${title} project`}
          className="block"
        >
          <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
            <Image
              src={image}
              alt={`${title} preview`}
              fill
              sizes="(max-width: 42rem) 100vw, 42rem"
              className="object-cover"
            />
          </div>
        </Link>
      )}

      <div className={cn("space-y-5 pt-5")}>
        <div className="flex items-start justify-between gap-4">
          <SubHeading as="h3" className="w-full">
            <Link
              href={href}
              className="block underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {title}
            </Link>
          </SubHeading>
        </div>

        <SubHeading>{description}</SubHeading>

        {technologies.length > 0 && (
          <TechStack
            technologies={technologies}
            variant="badges"
            label={`${title} technologies`}
          />
        )}

        <div className="flex flex-wrap gap-2 sm:gap-3">
          {liveUrl && (
            <Button
              render={
                <Link
                  href={liveUrl as Route}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              variant="outline"
              size="sm"
            >
              Live site
              <LinkIcon aria-hidden="true" size={18} weight="duotone" />
            </Button>
          )}
          {githubUrl && (
            <Button
              render={
                <Link
                  href={githubUrl as Route}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              variant="outline"
              size="sm"
            >
              GitHub
              <GithubLogoIcon aria-hidden="true" size={18} weight="duotone" />
            </Button>
          )}

          <Button
            render={<Link href={`/projects/${slug}` as Route} />}
            variant="outline"
            size="sm"
          >
            View Details
            <ArrowUpRightIcon aria-hidden="true" size={18} weight="duotone" />
          </Button>
        </div>
      </div>
    </article>
  )
}

function CompactProjectCard({
  href,
  title,
  description,
  image,
  liveUrl,
  githubUrl,
  slug,
  technologies,
}: ProjectCardProps) {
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
            <ProjectLogo slug={slug} />
            <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
              <span className="font-medium text-foreground group-hover:text-primary">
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
        {liveUrl && (
          <Button
            render={
              <Link
                href={liveUrl as Route}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            size="icon-sm"
            variant={"ghost"}
            className={
              "text-muted-primary hover:bg-transparent dark:hover:bg-transparent"
            }
            aria-label={`Visit ${title} live site`}
          >
            <LinkIcon
              aria-hidden="true"
              size={16}
              className="size-4"
              weight="duotone"
            />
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
              key="details"
              initial={{
                opacity: 0,
                height: 0,
                y: 8,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                height: "auto",
                y: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                height: 0,
                y: 8,
                filter: "blur(8px)",
              }}
              transition={{ duration, ease: "easeInOut" }}
              className="mt-2 overflow-hidden"
            >
              <div className="space-y-5 pb-3 sm:pb-4">
                {image && (
                  <Link
                    href={href}
                    aria-label={`View ${title} project`}
                    className="block"
                  >
                    <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                      <Image
                        src={image}
                        alt={`${title} preview`}
                        fill
                        sizes="(max-width: 42rem) 100vw, 42rem"
                        className="object-cover"
                      />
                    </div>
                  </Link>
                )}
                <SubHeading as="p">{description}</SubHeading>

                {technologies && technologies?.length > 0 && (
                  <TechStack
                    technologies={technologies}
                    variant="badges"
                    label={`${title} technologies`}
                  />
                )}

                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {liveUrl && (
                    <Button
                      render={
                        <Link
                          href={liveUrl as Route}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                      variant="default"
                      size="sm"
                    >
                      Live site
                      <LinkIcon aria-hidden="true" size={16} weight="duotone" />
                    </Button>
                  )}
                  {githubUrl && (
                    <Button
                      render={
                        <Link
                          href={githubUrl as Route}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                      variant="outline"
                      size="sm"
                    >
                      Repository
                      <GithubLogoIcon
                        aria-hidden="true"
                        size={16}
                        weight="duotone"
                      />
                    </Button>
                  )}

                  <Button
                    render={<Link href={href} />}
                    variant="outline"
                    size="sm"
                  >
                    View details
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      size={16}
                      weight="duotone"
                    />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  )
}
