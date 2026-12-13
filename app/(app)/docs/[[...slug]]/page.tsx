import { CustomMDX } from "@/components/docs/mdx"
import { DocBreadcrumbs } from "@/components/docs/doc-breadcrumbs"
import { DocTableOfContents } from "@/components/docs/doc-table-of-contents"
import {
  DocNavigationBottom,
  DocNavigationTop,
} from "@/components/docs/doc-navigation"
import { Heading } from "@/components/ui/heading"
import { Section } from "@/components/ui/section"
import { ShareMenu } from "@/components/ui/share-menu"
import { SubHeading } from "@/components/ui/sub-heading"
import {
  createMetadata,
  createOgImageUrl,
  PERSON_ID,
  siteConfig,
  WEBSITE_ID,
} from "@/lib/site"
import { formatDate, getDocBySlug, getDocs, getDocsBySection } from "@/lib/docs"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

type DocsParams = {
  slug?: string[]
}

type DocsPageProps = {
  params: Promise<DocsParams>
}

function getDocUrl(slug: string): string {
  const path = slug
    ? `/docs/${slug.split("/").map(encodeURIComponent).join("/")}`
    : "/docs"
  return new URL(path, siteConfig.url).toString()
}

export function generateStaticParams(): DocsParams[] {
  return getDocs().flatMap((doc) => [
    { slug: doc.slug ? doc.slug.split("/") : [] },
    ...(doc.legacySlug ? [{ slug: [doc.legacySlug] }] : []),
  ])
}

export async function generateMetadata({
  params,
}: DocsPageProps): Promise<Metadata> {
  const { slug = [] } = await params
  const doc = getDocBySlug(slug)
  if (!doc) {
    return {}
  }

  const { title, description, publishedAt } = doc.metadata
  return createMetadata({
    title,
    description,
    path: `/docs/${doc.slug.split("/").map(encodeURIComponent).join("/")}`,
    type: "article",
    publishedTime: publishedAt,
    imageLabel: "Technical documentation",
    keywords: [doc.section, "technical documentation", "software engineering"],
  })
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { slug = [] } = await params
  const doc = getDocBySlug(slug)
  if (!doc) {
    notFound()
  }

  const sectionDocs = getDocsBySection(doc.section)
  const currentIndex = sectionDocs.findIndex(
    (sectionDoc) => sectionDoc.slug === doc.slug
  )
  const previousDoc =
    currentIndex > 0 ? sectionDocs[currentIndex - 1] : undefined
  const nextDoc = currentIndex >= 0 ? sectionDocs[currentIndex + 1] : undefined
  const previous = previousDoc
    ? { slug: previousDoc.slug, title: previousDoc.metadata.title }
    : undefined
  const next = nextDoc
    ? { slug: nextDoc.slug, title: nextDoc.metadata.title }
    : undefined

  const url = getDocUrl(doc.slug)
  const ogImageUrl = createOgImageUrl(
    doc.metadata.title,
    doc.metadata.description,
    "Technical documentation"
  )
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: doc.metadata.title,
    description: doc.metadata.description,
    image: ogImageUrl,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en",
    articleSection: doc.section,
    author: {
      "@id": PERSON_ID,
    },
    publisher: { "@id": PERSON_ID },
    ...(doc.metadata.publishedAt
      ? { datePublished: doc.metadata.publishedAt }
      : {}),
  }

  return (
    <Section id="docs">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="space-y-6">
        <DocBreadcrumbs doc={doc} />
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Heading className="tracking-tighter">{doc.metadata.title}</Heading>
            <div className="flex items-center gap-3">
              <DocNavigationTop previous={previous} next={next} />
              <ShareMenu title={doc.metadata.title} url={url} />
            </div>
          </div>
          <SubHeading>{doc.metadata.description}</SubHeading>
          {doc.metadata.publishedAt && (
            <SubHeading as="h5" className="text-right">
              {formatDate(doc.metadata.publishedAt, true)}
            </SubHeading>
          )}
        </div>
      </div>
      <article id="doc-content" className="typeset typeset-docs">
        <CustomMDX source={doc.content} />
      </article>
      <DocTableOfContents />
      <DocNavigationBottom previous={previous} next={next} />
    </Section>
  )
}
