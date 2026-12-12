import {
  DAILY_DEV_URL,
  DISCORD_URL,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  X_URL,
} from "@/lib/constants"
import { CopyButton } from "@/components/docs/copy-button"
import Link from "next/link"

const SOCIAL_LINKS = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "X(Twitter)", href: X_URL },
  { label: "Discord", href: DISCORD_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "daily.dev", href: DAILY_DEV_URL },
  { label: "Email", href: `mailto:${EMAIL}`, copyText: EMAIL },
] as const

export function SocialLinks() {
  return (
    <nav aria-label="Social links">
      <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
        {SOCIAL_LINKS.map((link, index) => {
          const { label, href } = link
          const copyText = "copyText" in link ? link.copyText : undefined
          const isMail = href.startsWith("mailto:")
          return (
            <li key={label} className="inline-flex items-center gap-3">
              <Link
                href={href}
                {...(!isMail && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="htext-foreground font-medium underline decoration-solid underline-offset-4 hover:decoration-dashed focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {label}
              </Link>
              {copyText && (
                <CopyButton
                  type="button"
                  text={copyText}
                  docs={false}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="relative size-6 rounded-sm p-1"
                />
              )}
              {index < SOCIAL_LINKS.length - 1 && (
                <span aria-hidden="true" className="text-muted-foreground">
                  /
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
