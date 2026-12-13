import Image from "next/image"
import Link from "next/link"
import type { Route } from "next"
import {
  ArrowUpRightIcon,
  GithubLogoIcon,
  LinkIcon,
} from "@phosphor-icons/react/ssr"
import { Button } from "@/components/ui/button"
import { TechStack } from "@/components/shared/tech-stack"
import { SubHeading } from "@/components/ui/sub-heading"
import { cn } from "cn"

type ProjectCardProps = {
  href: Route
  title: string
  description: string
  image?: string
  liveUrl?: string
  githubUrl?: string
  technologies?: string[]
  slug?: string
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
}: ProjectCardProps) {
  return (
    <article
      className={cn(
        "grid overflow-hidden rounded-2xl border border-border/70 bg-card/60",
        image && "sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
      )}
    >
      {image && (
        <Link
          href={href}
          aria-label={`View ${title} project`}
          className="block p-3 sm:p-4"
        >
          <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted">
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

      <div
        className={cn(
          "flex min-w-0 flex-col gap-4 p-5",
          image && "sm:py-6 sm:pr-6 sm:pl-0"
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <SubHeading as="h3">
              <Link
                href={href}
                className="underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {title}
              </Link>
            </SubHeading>
          </div>
        </div>

        <SubHeading>{description}</SubHeading>

        {technologies.length > 0 && (
          <TechStack
            technologies={technologies}
            variant="badges"
            label={`${title} technologies`}
          />
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-1">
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
