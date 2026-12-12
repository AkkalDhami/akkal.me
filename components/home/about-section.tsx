"use client"

import Link from "next/link"

import { cn } from "@/lib/utils"
import {
  DAILY_DEV_URL,
  DISCORD_URL,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  LOCATION,
  NAME,
  X_URL,
} from "@/lib/constants"
import { Route } from "next"
import { PageSection } from "@/components/shared/page-section"

type InlineLinkProps = {
  href: string
  children: React.ReactNode
  className?: string
}

function InlineLink({ href, children, className }: InlineLinkProps) {
  const isMail = href.startsWith("mailto:")

  return (
    <Link
      href={href as Route}
      {...(!isMail && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn(
        "font-medium text-foreground underline decoration-foreground decoration-solid underline-offset-4 hover:decoration-dashed",
        "transition-colors hover:decoration-foreground",
        "rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
        className
      )}
    >
      {children}
    </Link>
  )
}

function Strong({
  children,
  className,
}: React.ComponentPropsWithoutRef<"strong">) {
  return (
    <strong className={cn("font-medium text-foreground", className)}>
      {children}
    </strong>
  )
}

export function AboutSection({ className }: { className?: string }) {
  return (
    <PageSection
      id="hero-section"
      title={`Hi, I’m ${NAME}`}
      description={`Full-stack Developer and second-year BSc.CSIT student based in ${LOCATION}.`}
      className={cn(className)}
    >
      <div className="space-y-5 text-base leading-7 text-muted-foreground">
        <p>
          I enjoy building software that solves real-world problems, exploring
          how systems work under the hood, and continuously improving my
          understanding of software engineering. I work mostly with{" "}
          <Strong>Next.js</Strong>, <Strong>React</Strong>,{" "}
          <Strong>Node.js</Strong>, <Strong>TypeScript</Strong>,{" "}
          <Strong>PostgreSQL</Strong> and <Strong>Tailwind CSS</Strong>.
        </p>

        <div>
          <p>
            Some of my favorite projects are{" "}
            <InlineLink href="https://servercn.vercel.app">servercn</InlineLink>
            , an open-source component registry for node.js backends, like the
            shadcn ecosystem but for the server side.
          </p>
          <p>
            <InlineLink href="https://opennotesbyme.vercel.app">
              OpenNotes
            </InlineLink>{" "}
            is a free, open-source platform where students and educators can
            discover, upload, download, and share educational notes, with no
            sign-up needed for browsing.
          </p>
          <p>
            <InlineLink href="https://nepui.vercel.app">nepui</InlineLink> is a
            css-first component library with accessible components for plain
            html and react.
          </p>
        </div>

        <p>
          I&apos;d love to connect, whether it&apos;s about work, collaboration,
          or just a chat. You can explore my code on{" "}
          <InlineLink href={GITHUB_URL}>GitHub</InlineLink>, connect with me on{" "}
          <InlineLink href={LINKEDIN_URL}>LinkedIn</InlineLink>, follow me on{" "}
          <InlineLink href={X_URL}>X(Twitter)</InlineLink>, find me on{" "}
          <InlineLink href={DISCORD_URL}>Discord</InlineLink>, or see what
          I&apos;m reading on{" "}
          <InlineLink href={DAILY_DEV_URL}>daily.dev</InlineLink>. You can also
          email me at <InlineLink href={`mailto:${EMAIL}`}>{EMAIL}</InlineLink>.
        </p>
      </div>
    </PageSection>
  )
}
