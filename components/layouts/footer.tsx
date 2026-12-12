import Link from "next/link"

import { cn } from "@/lib/utils"
import { NAME } from "@/lib/constants"
import { SubHeading } from "@/components/ui/sub-heading"
import { Profile } from "@/components/shared/profile"
import { getWebsiteHostname } from "@/lib/site"
import { menuItems } from "@/lib/menu-items"
import type { Route } from "next"
import { SocialLinks } from "../shared/social-links"

export const QUICK_LINKS = [
  ...menuItems,
  {
    label: "Writing",
    href: "/docs/writing",
  },
  {
    label: "Networking",
    href: "/docs/networking",
  },
  {
    label: "OS",
    href: "/docs/os",
  },
]

export function Footer({ className }: { className?: string }) {
  return (
    <footer
      className={cn("mx-auto mt-4 w-full max-w-2xl space-y-3", className)}
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Profile size="md" />
            <div className="space-y-2">
              <SubHeading as="h3" className="text-base">
                {NAME}
              </SubHeading>
              <SubHeading as="h4" className="text-sm text-muted-foreground">
                <Link
                  href={"https://www.akkal.com.np"}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="font-normal hover:text-foreground"
                >
                  {getWebsiteHostname("https://www.akkal.com.np")}
                </Link>
              </SubHeading>
            </div>
          </div>
          <p className="max-w-xs text-sm text-muted-foreground">
            Building modern web experiences with a focus on performance,
            scalability, and clean architecture.
          </p>
        </div>

        <nav aria-label="Social links">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm sm:max-w-xs sm:justify-end">
            {QUICK_LINKS.map(({ label, href }) => {
              return (
                <li key={label}>
                  <Link
                    href={href as Route}

                    className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <SocialLinks />

      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} {NAME}. All rights reserved.
      </p>
    </footer>
  )
}
