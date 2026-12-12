"use client"

import { Route } from "next"
import { ThemeToggle } from "./theme-toggle"
import { isActiveLink } from "@/utils/link"
import Link from "next/link"
import { cn } from "cn"
import { usePathname } from "next/navigation"

interface MenuItem {
  label: string
  href: Route
}

export const menuItems: MenuItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Playbook", href: "/playbook" },
  { label: "Templates", href: "/templates" },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 left-0 z-40 mx-auto mt-4 flex w-full max-w-2xl flex-wrap items-center justify-between gap-3 bg-background py-2">
      <div className="flex items-center gap-4">
        {menuItems.map((item) => {
          const isActive = isActiveLink(pathname, item.href)

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "relative cursor-pointer text-sm font-medium hover:text-primary",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              <span className="relative z-10">{item.label}</span>
            </Link>
          )
        })}
      </div>
      <ThemeToggle />
    </nav>
  )
}
