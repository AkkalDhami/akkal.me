import type { Route } from "next"
import { getDocs, type DocEntry, type DocSectionType } from "@/lib/docs"
import { DocsFolderAccordion } from "@/components/docs/docs-section-accordion"
import { WritingCard } from "@/components/shared/writing-card"
import type { ReactNode } from "react"

function renderTopics(
  parentSlug: string,
  docs: DocEntry[],
  moduleIndex: number = 1
): ReactNode {
  const parentDepth = parentSlug.split("/").length
  const children = docs.filter(
    (doc) =>
      doc.slug.startsWith(`${parentSlug}/`) &&
      doc.slug.split("/").length === parentDepth + 1
  )

  return children.map((topic, i) => {
    const hasChildren =
      topic.isIndex && docs.some((doc) => doc.slug.startsWith(`${topic.slug}/`))

    if (hasChildren) {
      return (
        <DocsFolderAccordion
          key={topic.slug}
          label={topic.metadata.title}
          description={topic.metadata.description}
          href={`/docs/${topic.slug}` as Route}
          expandable
          className="ps-0 sm:ps-0"
        >
          {renderTopics(topic.slug, docs, i + 1)}
        </DocsFolderAccordion>
      )
    }

    return (
      <WritingCard
        key={topic.slug}
        metadata={topic.metadata}
        section={topic.section}
        slug={topic.slug}
        variant="minimal"
        index={i + 1}
        moduleIndex={moduleIndex}
      />
    )
  })
}

export function DocTopics({
  type,
  path,
}: {
  type: DocSectionType
  path?: string
}) {
  const relativePath = path?.split("/").filter(Boolean).join("/")
  const scope = relativePath ? `${type}/${relativePath}` : type
  const docs = getDocs().filter(
    (doc) =>
      doc.section === type &&
      doc.slug !== scope &&
      doc.slug.startsWith(`${scope}/`)
  )

  if (docs.length === 0) {
    return null
  }

  return (
    <div className="not-typeset space-y-5">{renderTopics(scope, docs)}</div>
  )
}
