import type { Metadata } from "next"
import {
  DAILY_DEV_URL,
  GITHUB_URL,
  LINKEDIN_URL,
  NAME,
  PORTFOLIO_URL,
  X_URL,
  X_USERNAME,
} from "@/lib/constants"

export const CREATOR_NAME = NAME
export const CREATOR_URL = PORTFOLIO_URL
export const SITE_URL = new URL(PORTFOLIO_URL).origin
export const APP_NAME = CREATOR_NAME

export const DEFAULT_TITLE = "Akkal Dhami | Full-Stack Developer in Nepal"
export const DEFAULT_DESCRIPTION =
  "Akkal Dhami is a full-stack developer in Kathmandu, Nepal, building fast, accessible web experiences with React, Next.js, TypeScript, and Node.js."
export const CREATOR_DESCRIPTION =
  "Akkal Dhami is a full-stack developer based in Kathmandu, Nepal, focused on building fast, accessible web applications."

export const DEFAULT_KEYWORDS = [
  "Akkal Dhami",
  "Akkal Dhami developer",
  "full-stack developer Nepal",
  "software developer Kathmandu",
  "web developer Nepal",
  "React developer",
  "Next.js developer",
  "TypeScript developer",
  "Node.js developer",
  "software engineering",
  "web development portfolio",
  "technical writing",
]

export const INDEXABLE_ROBOTS = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
} satisfies Metadata["robots"]

export const siteConfig = {
  name: APP_NAME,
  description: DEFAULT_DESCRIPTION,
  url: SITE_URL,
  tagline: "Full-stack developer",
  author: CREATOR_NAME,
  keywords: DEFAULT_KEYWORDS,
}

export function absoluteUrl(path = "") {
  return new URL(path, `${SITE_URL}/`).toString()
}

export function createOgImageUrl(
  title: string,
  description: string,
  label = siteConfig.tagline
) {
  const imageUrl = new URL("/og", SITE_URL)
  imageUrl.searchParams.set("title", title)
  imageUrl.searchParams.set("description", description)
  imageUrl.searchParams.set("label", label)
  return imageUrl.toString()
}

interface CreateMetadataOptions {
  title: string
  description?: string
  path?: string
  image?: string | null
  imageAlt?: string
  imageDimensions?: { width: number; height: number }
  imageLabel?: string
  keywords?: string[]
  authors?: string[]
  type?: "website" | "article"
  publishedTime?: string
  modifiedTime?: string
  absoluteTitle?: boolean
  noIndex?: boolean
}

export function createMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "",
  image,
  imageAlt,
  imageDimensions,
  imageLabel,
  keywords: pageKeywords,
  authors,
  type = "website",
  publishedTime,
  modifiedTime,
  absoluteTitle = false,
  noIndex = false,
}: CreateMetadataOptions): Metadata {
  const url = absoluteUrl(path)
  const imageUrl =
    image === null
      ? undefined
      : image
        ? absoluteUrl(image)
        : createOgImageUrl(title, description, imageLabel)
  const authorNames = authors?.length ? authors : [CREATOR_NAME]
  const keywords = Array.from(
    new Set([...(pageKeywords ?? []), ...DEFAULT_KEYWORDS])
  )
  const images = imageUrl
    ? [
        {
          url: imageUrl,
          width: imageDimensions?.width ?? 1200,
          height: imageDimensions?.height ?? 630,
          alt: imageAlt ?? `${title} — ${APP_NAME}`,
        },
      ]
    : undefined
  const commonOpenGraph = {
    siteName: APP_NAME,
    title,
    description,
    url,
    locale: "en_US" as const,
    ...(images ? { images } : {}),
  }
  const openGraph: Metadata["openGraph"] =
    type === "article"
      ? {
          ...commonOpenGraph,
          type: "article",
          authors: authorNames,
          ...(publishedTime ? { publishedTime } : {}),
          ...(modifiedTime ? { modifiedTime } : {}),
        }
      : {
          ...commonOpenGraph,
          type: "website",
        }

  return {
    metadataBase: new URL(SITE_URL),
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    authors: authorNames.map((name) => ({ name, url: CREATOR_URL })),
    creator: CREATOR_NAME,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : INDEXABLE_ROBOTS,
    openGraph,
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: `@${X_USERNAME}`,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  }
}

export const PERSON_ID = absoluteUrl("/#person")
export const WEBSITE_ID = absoluteUrl("/#website")

export const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: CREATOR_NAME,
      url: CREATOR_URL,
      image: absoluteUrl("/images/profile.png"),
      jobTitle: "Full-stack developer",
      description: CREATOR_DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
      sameAs: [GITHUB_URL, LINKEDIN_URL, X_URL, DAILY_DEV_URL],
      knowsAbout: [
        "Full-stack web development",
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Accessible web design",
        "Software engineering",
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: absoluteUrl("/"),
      name: APP_NAME,
      description: DEFAULT_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
      creator: { "@id": PERSON_ID },
    },
  ],
} as const

export const PROFILE_PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": absoluteUrl("/#profile"),
  url: absoluteUrl("/"),
  name: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: { "@id": PERSON_ID },
} as const

export function getWebsiteHostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return url
  }
}
