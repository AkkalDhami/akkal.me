import Link from "next/link"
import { type DocMetadata } from "@/lib/docs"
import { SubHeading } from "@/components/ui/sub-heading"
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr"

export function WritingCard({
  metadata,
  section,
  slug,
}: {
  metadata: DocMetadata
  section: string
  slug: string
}) {
  const sectionLabel = section.replaceAll("-", " ")

  return (
    <Link
      href={`/docs/${slug}`}
      aria-label={`Read ${sectionLabel} document: ${metadata.title}`}
      className="group flex h-full flex-col justify-between gap-5 rounded-lg bg-muted/50 p-4 transition-colors hover:bg-muted/80"
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <span className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
            {sectionLabel}
          </span>
          <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
        </div>
        <div className="space-y-2">
          <SubHeading
            as="h4"
            className="line-clamp-1 text-foreground group-hover:text-primary"
          >
            {metadata.title}
          </SubHeading>
          <SubHeading as="h5" className="line-clamp-1">
            {metadata.description}
          </SubHeading>
        </div>
      </div>
    </Link>
  )
}
