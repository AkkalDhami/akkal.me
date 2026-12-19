import React from "react"
import {
  DocsSidebar,
  type DocsSidebarGroup,
} from "@/components/docs/docs-sidebar"
import { DocTableOfContentsDesktop } from "@/components/docs/doc-table-of-contents-desktop"
import { Container } from "@/components/ui/container"
import { MODULE_SECTIONS } from "@/lib/constants"
import { getDocs, type DocSectionType } from "@/lib/docs"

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
        .filter((doc) => !(doc.isIndex && doc.slug === section))
        .map((doc) => ({
          label: doc.metadata.title,
          href: `/docs/${doc.slug}`,
          // Module index docs (e.g. os/module-01) are folders; chapters live inside them.
          module: doc.isIndex,
        })),
    })
  }

  return groups
}

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <aside
        className="hidden w-60 shrink-0 lg:block"
        aria-label="Documentation"
      >
        <div className="fixed top-12 z-50 max-h-[calc(100dvh-6rem)] scroll-fade-y scrollbar-none overflow-y-auto bg-background pt-6 pb-8">
          <DocsSidebar groups={getDocsSidebarGroups()} />
        </div>
      </aside>

      <Container>{children}</Container>
      <aside
        className="hidden w-60 shrink-0 lg:block"
        aria-label="Table of contents"
      >
        <div className="fixed top-12 right-12 z-50 max-h-[calc(100dvh-10rem)] w-65 scroll-fade-y scrollbar-none overflow-y-auto bg-background pt-6 pb-8">
          <DocTableOfContentsDesktop />
        </div>
      </aside>
    </div>
  )
}
