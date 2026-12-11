import { getDocs, type DocSectionType } from "@/lib/docs"
import { WritingCard } from "@/components/shared/writing-card"

export function DocTopics({
  type,
  path,
}: {
  type: DocSectionType
  path?: string
}) {
  const relativePath = path?.split("/").filter(Boolean).join("/")
  const scope = relativePath ? `${type}/${relativePath}` : type
  const topics = getDocs().filter(
    (doc) =>
      doc.section === type &&
      doc.slug !== scope &&
      doc.slug.startsWith(`${scope}/`)
  )

  if (topics.length === 0) {
    return null
  }

  return (
    <div className="not-typeset grid gap-3 sm:grid-cols-1">
      {topics.map((topic) => (
        <WritingCard
          key={topic.slug}
          metadata={topic.metadata}
          section={type}
          slug={topic.slug}
        />
      ))}
    </div>
  )
}
