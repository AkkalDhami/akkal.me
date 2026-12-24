"use client"

import { menuItems } from "@/lib/menu-items"
import { ThemeToggle } from "./theme-toggle"
import { isActiveLink } from "@/utils/link"
import Link from "next/link"
import { cn } from "cn"
import { usePathname, useRouter } from "next/navigation"
import { CommandMenu } from "../ui/command-menu"
import type { CommandMenuAction } from "../ui/command-menu"
import type { Route } from "next"

type NavbarProps = {
  docsItems: { label: string; href: string }[]
}

export function Navbar({ docsItems }: NavbarProps) {
  const pathname = usePathname()
  const router = useRouter()

  const actions: CommandMenuAction[] = [
    ...menuItems.map((item) => ({
      id: item.href,
      label: item.label,
      group: "Pages",
      action: () => router.push(item.href as Route),
    })),
    ...docsItems.map((item) => ({
      id: item.href,
      label: item.label,
      group: item.href.startsWith("/docs/writing/")
        ? "Writing"
        : item.href.startsWith("/docs/os/")
          ? "Operating Systems"
          : "Docs",
      action: () => router.push(item.href as Route),
    })),
    {
      id: "/projects",
      label: "All Projects",
      group: "Projects",
      action: () => router.push("/projects"),
    },
    {
      id: "/playbook",
      label: "Playbook",
      group: "Other",
      action: () => router.push("/playbook"),
    },
    {
      id: "/templates",
      label: "Templates",
      group: "Other",
      action: () => router.push("/templates"),
    },
  ]

  return (
    <div className="sticky top-0 left-0 z-20 mt-4 w-full bg-background py-2">
      <nav className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-3">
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
        <CommandMenu actions={actions} />
      </nav>
    </div>
  )
}
