import { PageSection } from "@/components/shared/page-section"
import { Container } from "@/components/ui/container"
import { createMetadata } from "@/lib/site"

export const metadata = createMetadata({
  title: "Projects",
  description:
    "Explore projects by Akkal Dhami, including full-stack web applications and software engineering work.",
  path: "/projects",
  imageLabel: "Selected projects",
  keywords: ["web development projects", "full-stack projects"],
})

export default function page() {
  return (
    <Container>
      <PageSection
        id="projects"
        title="Projects"
        description="A collection of my projects, showcasing my work and contributions."
      ></PageSection>
    </Container>
  )
}
