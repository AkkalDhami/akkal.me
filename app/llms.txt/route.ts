import { getDocs } from "@/lib/docs"
import { absoluteUrl, siteConfig } from "@/lib/site"

export function GET() {
  const documents = getDocs().map((doc) => {
    const path = doc.slug
      ? `/docs/${doc.slug.split("/").map(encodeURIComponent).join("/")}`
      : "/docs"
    return `- [${doc.metadata.title}](${absoluteUrl(path)}): ${doc.metadata.description}`
  })
  const content = [
    `# ${siteConfig.author}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Portfolio",
    `- [Home](${absoluteUrl("/")})`,
    `- [Projects](${absoluteUrl("/projects")})`,
    `- [Templates](${absoluteUrl("/templates")})`,
    `- [Writing](${absoluteUrl("/writing")})`,
    "",
    "## Documentation",
    ...documents,
  ].join("\n")

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  })
}
