import type { MetadataRoute } from "next"
import { getDocs } from "@/lib/docs"
import { absoluteUrl } from "@/lib/site"

const staticPages = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/projects", priority: 0.8, changeFrequency: "monthly" },
  { path: "/templates", priority: 0.7, changeFrequency: "monthly" },
  { path: "/writing", priority: 0.8, changeFrequency: "weekly" },
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const staticUrls = staticPages.map(({ path, ...page }) => ({
    url: absoluteUrl(path),
    ...page,
  }))
  const documentUrls = getDocs().map((doc) => ({
    url: absoluteUrl(
      doc.slug
        ? `/docs/${doc.slug.split("/").map(encodeURIComponent).join("/")}`
        : "/docs"
    ),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  return [...staticUrls, ...documentUrls]
}
