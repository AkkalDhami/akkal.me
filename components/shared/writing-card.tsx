import Link from "next/link"
import { formatDate, type DocMetadata } from "@/lib/docs"
import { SubHeading } from "@/components/ui/sub-heading"
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr"
import { cn } from "cn"

export function WritingCard({
  metadata,
  section,
  slug,
  variant = "default",
  moduleIndex,
  index,
}: {
  metadata: DocMetadata
  section: string
  slug: string
  variant?: "default" | "minimal"
  moduleIndex?: number
  index?: number
}) {
  const sectionLabel = section.replaceAll("-", " ")

  const title =
    section === "writing"
      ? `${index?.toLocaleString().padStart(2, "0")}. ${metadata.title}`
      : `${moduleIndex}.${index} ${metadata.title}`

  return (
    <Link
      href={`/docs/${slug}`}
      aria-label={`Read ${sectionLabel} document: ${metadata.title}`}
      className={cn(
        "group flex h-full flex-col justify-between gap-5 rounded-lg bg-muted/50 p-4 transition-colors hover:bg-muted/80",
        variant === "minimal" && "bg-transparent p-0 hover:bg-transparent"
      )}
    >
      <div className="w-full space-y-1">
        <div className="flex items-center justify-between gap-2">
          <SubHeading
            as="h3"
            className={cn(
              "line-clamp-1 text-base text-muted-primary trim-none group-hover:text-primary",
              variant === "minimal" &&
                "underline-offset-4 group-hover:underline"
            )}
          >
            {title}
          </SubHeading>
          <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
        </div>
        <SubHeading as="p" className="line-clamp-1 text-sm trim-none">
          {metadata.description}
        </SubHeading>

        <p className="text-right text-xs text-muted-foreground">
          {metadata?.publishedAt && formatDate(metadata.publishedAt)}
        </p>
      </div>
    </Link>
  )
}
