"use client"

import { usePathname } from "next/navigation"
import {
  BounceSidebar,
  type BounceSidebarItem,
} from "@/components/ui/bounce-sidebar"
import type { DocSectionType } from "@/lib/docs"

export type DocsSidebarGroup = {
  section: DocSectionType
  label: string
  items: { label: string; href: string; module: boolean }[]
}

function getCurrentSection(
  pathname: string | null,
  groups: DocsSidebarGroup[]
): DocSectionType | undefined {
  const segments = pathname?.split("/").filter(Boolean) ?? []
  // pathname is /docs/<section>/... for canonical doc URLs
  const first = segments[1]

  if (first && groups.some((group) => group.section === first)) {
    return first as DocSectionType
  }

  // Legacy writing slugs: /docs/yaml resolves to /docs/writing/yaml
  if (
    segments.length === 2 &&
    groups.some((group) => group.section === "writing")
  ) {
    return "writing"
  }

  return undefined
}

export function DocsSidebar({ groups }: { groups: DocsSidebarGroup[] }) {
  const pathname = usePathname()
  const currentSection = getCurrentSection(pathname, groups)
  const group = groups.find((item) => item.section === currentSection)

  if (!group) return null

  const items: BounceSidebarItem[] = [
    { label: group.label, heading: true },
    ...group.items,
  ]

  const slug = pathname?.replace(/^\/docs\//, "") ?? ""
  const activeIndex = items.findIndex((item) => {
    if (typeof item === "string" || "heading" in item || !item.href) {
      return false
    }
    if (item.href === pathname) return true
    // Legacy writing slugs: /docs/yaml resolves to /docs/writing/yaml
    return !slug.includes("/") && item.href.endsWith(`/${slug}`)
  })

  console.log({
    items,
  })

  return (
    <BounceSidebar
      items={items}
      value={activeIndex >= 0 ? activeIndex : undefined}
      defaultValue={group.items.length ? 1 : 0}
    />
  )
}
