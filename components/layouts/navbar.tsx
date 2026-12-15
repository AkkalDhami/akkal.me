"use client"

import { menuItems } from "@/lib/menu-items"
import { ThemeToggle } from "./theme-toggle"
import { isActiveLink } from "@/utils/link"
import Link from "next/link"
import { cn } from "cn"
import { usePathname } from "next/navigation"

export function Navbar() {
  const pathname = usePathname()

  return (
    <div className="sticky top-0 left-0 z-40 mt-4 w-full bg-background py-2">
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
      </nav>
    </div>
  )
}
