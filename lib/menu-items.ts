import type { Route } from "next"

type MenuItem = {
  label: string
  href: Route
}

export const menuItems: MenuItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/docs/writing" as Route },
  { label: "Templates", href: "/templates" },
]
