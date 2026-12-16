import {
  DocsSidebar,
  type DocsSidebarGroup,
} from "@/components/docs/docs-sidebar"
import { Container } from "@/components/ui/container"
import { MODULE_SECTIONS } from "@/lib/constants"
import { getDocs, type DocSectionType } from "@/lib/docs"
import React from "react"

function formatSection(section: DocSectionType) {
  return section
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function getDocsSidebarGroups(): DocsSidebarGroup[] {
  const docs = getDocs()
  const groups: DocsSidebarGroup[] = []

  for (const section of MODULE_SECTIONS) {
    const sectionDocs = docs.filter((doc) => doc.section === section)
    if (!sectionDocs.length) continue

    const sectionIndex = sectionDocs.find(
      (doc) => doc.isIndex && doc.slug === section
    )

    groups.push({
      section,
      label: sectionIndex?.metadata.title ?? formatSection(section),
      items: sectionDocs
        // The section index is already represented by the group label.
        .filter((doc) => !(doc.isIndex && doc.slug === section))
        .map((doc) => ({
          label: doc.metadata.title,
          href: `/docs/${doc.slug}`,
        })),
    })
  }

  return groups
}

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="lg:justify-center">
      <aside
        className="hidden bg-background lg:block"
        aria-label="Documentation"
      >
        <div className="fixed top-20 z-50 max-h-[calc(100dvh-7rem)] scrollbar-thin overflow-y-auto pt-6 pb-8">
          <DocsSidebar groups={getDocsSidebarGroups()} />
        </div>
      </aside>
      <Container className="mx-autolg:mx-0">{children}</Container>
    </div>
  )
}
