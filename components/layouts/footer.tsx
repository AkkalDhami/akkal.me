import Link from "next/link"

import { cn } from "@/lib/utils"
import { GITHUB_REPO_URL, NAME } from "@/lib/constants"
import { SubHeading } from "@/components/ui/sub-heading"
import { Profile } from "@/components/shared/profile"
import { APP_NAME, getWebsiteHostname } from "@/lib/site"
import { menuItems } from "@/lib/menu-items"
import type { Route } from "next"
import { SocialLinks } from "@/components/shared/social-links"
import { CurrentTime } from "@/components/shared/current-time"

export const QUICK_LINKS = [
  ...menuItems,
  {
    label: "Writing",
    href: "/docs/writing",
  },
  // {
  //   label: "Networking",
  //   href: "/docs/networking",
  // },
  {
    label: "OS",
    href: "/docs/os",
  },
  // {
  //   label: "System Design",
  //   href: "/docs/system-design",
  // },
]

export function Footer({ className }: { className?: string }) {
  return (
    <footer
      className={cn("mx-auto mt-4 w-full max-w-2xl space-y-4", className)}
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
                  className="font-normal underline-offset-2 hover:text-foreground hover:underline"
                >
                  {getWebsiteHostname("https://www.akkal.com.np")}
                </Link>
              </SubHeading>
            </div>
          </div>
        </div>

        <nav aria-label="Social links">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm sm:max-w-xs sm:justify-end">
            <li>
              <Link
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                GitHub Repo
              </Link>
            </li>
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {NAME}. All rights reserved.
        </p>
        <p className="text-sm text-muted-foreground">
          Inspired by{" "}
          <Link
            href="https://www.designerdada.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline underline-offset-4 hover:decoration-dashed focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Akash Bhadange
          </Link>
        </p>
      </div>

      <div className="flex items-center justify-center">
        <CurrentTime />
      </div>

      <p className="m-0 mb-[-0.2em] bg-linear-to-b from-foreground/15 to-transparent to-95% bg-clip-text pt-6 text-center font-serif text-[clamp(8rem,12vw,12rem)] leading-none whitespace-nowrap text-transparent select-none">
        {APP_NAME.split(" ")[0]}
      </p>
    </footer>
  )
}
