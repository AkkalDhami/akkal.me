import type { Route } from "next"

type MenuItem = {
  label: string
  href: Route
}

export const menuItems: MenuItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Playbook", href: "/playbook" },
  { label: "Templates", href: "/templates" },
]
