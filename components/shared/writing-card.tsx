import Link from "next/link"
import { type DocMetadata } from "@/lib/docs"
import { SubHeading } from "@/components/ui/sub-heading"
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr"
import { cn } from "cn"

export function WritingCard({
  metadata,
  section,
  slug,
  variant = "default",
  index = 1,
}: {
  metadata: DocMetadata
  section: string
  slug: string
  index?: number
  variant?: "default" | "minimal"
}) {
  const sectionLabel = section.replaceAll("-", " ")

  return (
    <Link
      href={`/docs/${slug}`}
      aria-label={`Read ${sectionLabel} document: ${metadata.title}`}
      className={cn(
        "group flex h-full flex-col justify-between gap-5 rounded-lg bg-muted/50 p-4 transition-colors hover:bg-muted/80",
        variant === "minimal" && "bg-transparent p-0 hover:bg-transparent"
      )}
    >
      <div className="space-y-1">
        <div className="flex items-start justify-between gap-3">
          <span className="font-monoo text-[11px] font-medium tracking-wide text-muted-foreground uppercase tabular-nums">
            {index}. {sectionLabel}
          </span>
          <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
        </div>
        <div className="space-y-1">
          <SubHeading
            as="h4"
            className={cn(
              "line-clamp-1 text-foreground trim-none group-hover:text-primary",
              variant === "minimal" &&
                "underline-offset-4 group-hover:underline"
            )}
          >
            {metadata.title}
          </SubHeading>
          <SubHeading as="h5" className="line-clamp-1 trim-none">
            {metadata.description}
          </SubHeading>
        </div>
      </div>
    </Link>
  )
}
