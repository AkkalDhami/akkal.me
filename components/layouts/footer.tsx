import Link from "next/link"

import { cn } from "@/lib/utils"
import {
  DAILY_DEV_URL,
  DISCORD_URL,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  NAME,
  X_URL,
} from "@/lib/constants"
import { SubHeading } from "@/components/ui/sub-heading"
import { Profile } from "@/components/shared/profile"
import { getWebsiteHostname } from "@/lib/site"

const SOCIAL_LINKS = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "X(Twitter)", href: X_URL },
  { label: "Discord", href: DISCORD_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "daily.dev", href: DAILY_DEV_URL },
  { label: "Email", href: `mailto:${EMAIL}` },
] as const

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
              <SubHeading as="h4">{NAME}</SubHeading>
              <SubHeading as="h5">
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
            {SOCIAL_LINKS.map(({ label, href }) => {
              const isMail = href.startsWith("mailto:")
              return (
                <li key={label}>
                  <Link
                    href={href}
                    {...(!isMail && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="rounded-sm text-muted-foreground underline decoration-dashed underline-offset-4 hover:text-foreground hover:decoration-solid focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} {NAME}. All rights reserved.
      </p>
    </footer>
  )
}
