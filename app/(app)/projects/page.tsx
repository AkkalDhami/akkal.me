import { PageSection } from "@/components/shared/page-section"
import { Container } from "@/components/ui/container"
import { ProjectCard } from "@/components/projects/project-card"
import { getProjects } from "@/lib/docs"
import { createMetadata } from "@/lib/site"
import type { Route } from "next"

export const metadata = createMetadata({
  title: "Projects",
  description:
    "Explore projects by Akkal Dhami, including full-stack web applications and software engineering work.",
  path: "/projects",
  imageLabel: "Selected projects",
  keywords: ["web development projects", "full-stack projects"],
})

function getProjectHref(slug: string): Route {
  return `/projects/${slug
    .split("/")
    .map(encodeURIComponent)
    .join("/")}` as Route
}

export default function ProjectsPage() {
  const projects = getProjects()

  return (
    <Container>
      <PageSection
        id="projects"
        title="Projects"
        description="A collection of my projects, showcasing my work and contributions."
        className="space-y-6"
      >
        <ul className="grid grid-cols-1 gap-4">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard
                slug={project.slug}
                href={getProjectHref(project.slug)}
                title={project.metadata.title}
                description={project.metadata.description}
                image={project.metadata.image}
                liveUrl={project.metadata.liveUrl}
                githubUrl={project.metadata.githubUrl}
                technologies={project.metadata.technologies}
              />
            </li>
          ))}
        </ul>
      </PageSection>
    </Container>
  )
}
