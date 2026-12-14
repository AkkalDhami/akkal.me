import { CustomMDX } from "@/components/docs/mdx"
import { DocTableOfContents } from "@/components/docs/doc-table-of-contents"
import { Heading } from "@/components/ui/heading"
import { Section } from "@/components/ui/section"
import { SubHeading } from "@/components/ui/sub-heading"
import type { ReactNode } from "react"

type MdxDetailPageProps = {
  id: string
  title: string
  description: string
  source: string
  breadcrumbs?: ReactNode
  actions?: ReactNode
  headerContent?: ReactNode
  footer?: ReactNode
}

export function MdxDetailPage({
  id,
  title,
  description,
  source,
  breadcrumbs,
  actions,
  headerContent,
  footer,
}: MdxDetailPageProps) {
  return (
    <Section id={id}>
      {breadcrumbs}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Heading className="tracking-tighter">{title}</Heading>
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </div>
        <SubHeading>{description}</SubHeading>
        {headerContent}
      </div>
      <article id="doc-content" className="typeset typeset-docs">
        <CustomMDX source={source} />
      </article>
      <DocTableOfContents />
      {footer}
    </Section>
  )
}
