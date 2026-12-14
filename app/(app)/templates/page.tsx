import { TemplateSection } from "@/components/templates/template-section"
import { Container } from "@/components/ui/container"
import { createMetadata } from "@/lib/site"

export const metadata = createMetadata({
  title: "Templates",
  description:
    "Browse reusable web and UI templates by Akkal Dhami, created for practical front-end development.",
  path: "/templates",
  imageLabel: "Web and UI templates",
  keywords: ["web templates", "UI templates", "Next.js templates"],
})

export default function page() {
  return (
    <Container>
      <TemplateSection variant="default" />
    </Container>
  )
}
