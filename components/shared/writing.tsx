import type { Route } from "next"
import type { ReactNode } from "react"
import { getDocs, type DocEntry, type DocSectionType } from "@/lib/docs"
import {
  DocsFolderAccordion,
  DocsSectionAccordion,
} from "@/components/docs/docs-section-accordion"
import { WritingCard } from "./writing-card"

type DocTreeNode = {
  name: string
  index?: DocEntry
  documents: DocEntry[]
  children: DocTreeNode[]
}

function createDocTree(docs: DocEntry[], section: DocSectionType): DocTreeNode {
  const root: DocTreeNode = {
    name: section,
    documents: [],
    children: [],
  }

  for (const doc of docs) {
    const slugParts = doc.slug.split("/").slice(1)
    const folderParts = doc.isIndex ? slugParts : slugParts.slice(0, -1)
    let node = root

    for (const name of folderParts) {
      let child = node.children.find((item) => item.name === name)
      if (!child) {
        child = { name, documents: [], children: [] }
        node.children.push(child)
      }
      node = child
    }

    if (doc.isIndex) {
      node.index = doc
    } else {
      node.documents.push(doc)
    }
  }

  return root
}

function renderDocTree(
  node: DocTreeNode,
  section: DocSectionType,
  moduleIndex: number = 1
): ReactNode {
  return (
    <>
      {node.documents.map((doc, i) => (
        <WritingCard
          variant="minimal"
          key={doc.slug}
          metadata={doc.metadata}
          section={section}
          slug={doc.slug}
          index={i + 1}
          moduleIndex={moduleIndex}
        />
      ))}
      {node.children.map((folder, i) => {
        const hasChildren =
          folder.documents.length > 0 || folder.children.length > 0
        const folderLabel = folder.name
          .replaceAll("-", " ")
          .replace(/\b\w/g, (letter) => letter.toUpperCase())

        return (
          <DocsFolderAccordion
            key={folder.name}
            label={folder.index?.metadata.title ?? folderLabel}
            description={folder.index?.metadata.description}
            href={
              folder.index ? (`/docs/${folder.index.slug}` as Route) : undefined
            }
            expandable={hasChildren}
          >
            {hasChildren ? renderDocTree(folder, section, i + 1) : undefined}
          </DocsFolderAccordion>
        )
      })}
    </>
  )
}

export function Writings({
  open,
  section: scopedSection,
}: {
  open?: boolean
  section?: DocSectionType
}) {
  const docs = getDocs().filter(
    (doc) => !scopedSection || doc.section === scopedSection
  )
  const docsBySection = docs.reduce((sections, doc) => {
    const docs = sections.get(doc.section) ?? []
    docs.push(doc)
    sections.set(doc.section, docs)
    return sections
  }, new Map<DocSectionType, ReturnType<typeof getDocs>>())

  if (scopedSection) {
    const sectionIndex = docs.find(
      (doc) => doc.isIndex && doc.slug === scopedSection
    )
    const sectionDocs = docs.filter((doc) => doc !== sectionIndex)
    if (!sectionDocs.length) return null

    const docTree = createDocTree(sectionDocs, scopedSection)

    return (
      <div className="space-y-3">{renderDocTree(docTree, scopedSection)}</div>
    )
  }

  return (
    <div className="space-y-6">
      {Array.from(docsBySection, ([section, docs]) => {
        const sectionIndex = docs.find(
          (doc) => doc.isIndex && doc.slug === section
        )
        const sectionDocs = docs.filter((doc) => doc !== sectionIndex)
        const docTree = createDocTree(sectionDocs, section)
        const sectionTitle =
          sectionIndex?.metadata.title ??
          section
            .replaceAll("-", " ")
            .replace(/\b\w/g, (letter) => letter.toUpperCase())

        return (
          <DocsSectionAccordion
            key={section}
            open={open}
            section={section}
            label={sectionTitle}
            description={sectionIndex?.metadata.description}
            href={
              sectionIndex ? (`/docs/${sectionIndex.slug}` as Route) : undefined
            }
            count={sectionDocs.length}
          >
            <div className="space-y-3">{renderDocTree(docTree, section)}</div>
          </DocsSectionAccordion>
        )
      })}
    </div>
  )
}
