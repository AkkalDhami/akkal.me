import { PageSection } from "@/components/shared/page-section"
import { DocSectionType, getDocs } from "@/lib/docs"
import { Writings } from "@/components/shared/writing"

export function WritingSection({ section }: { section: DocSectionType }) {
  const docs = getDocs()
  const sectionIndex = docs.find(
    (doc) => doc.section === section && doc.isIndex && doc.slug === section
  )
  const sectionDocs = docs.filter(
    (doc) => doc.section === section && !doc.isIndex
  )

  if (!sectionDocs.length) return null

  const title =
    sectionIndex?.metadata.title ??
    section
      .replaceAll("-", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
  const description =
    sectionIndex?.metadata.description ??
    `A collection of my ${section} writing.`

  return (
    <PageSection
      id={`${section}-section`}
      title={title}
      description={description}
    >
      <Writings section={section} open />
    </PageSection>
  )
}
