import { DocBreadcrumbs } from "@/components/docs/doc-breadcrumbs"
import {
  DocNavigationBottom,
  DocNavigationTop,
} from "@/components/docs/doc-navigation"
import { ShareMenu } from "@/components/ui/share-menu"
import { SubHeading } from "@/components/ui/sub-heading"
import { MdxDetailPage } from "@/components/shared/mdx-detail-page"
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
import { CalendarBlankIcon } from "@phosphor-icons/react/ssr"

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
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <MdxDetailPage
        id="docs"
        title={doc.metadata.title}
        description={doc.metadata.description}
        source={doc.content}
        breadcrumbs={<DocBreadcrumbs doc={doc} />}
        actions={
          <>
            <DocNavigationTop previous={previous} next={next} />
            <ShareMenu title={doc.metadata.title} url={url} />
          </>
        }
        headerContent={
          doc.metadata.publishedAt && (
            <SubHeading as="h5" className="flex items-center justify-end gap-1">
              <CalendarBlankIcon
                size={24}
                weight="duotone"
                className="size-4"
              />
              {formatDate(doc.metadata.publishedAt, true)}
            </SubHeading>
          )
        }
        footer={<DocNavigationBottom previous={previous} next={next} />}
      />
    </>
  )
}
