import { ProjectCard } from "@/components/projects/project-card"
import type { ProjectEntry } from "@/lib/docs"
import type { Route } from "next"

function getProjectHref(slug: string): Route {
  return `/projects/${slug
    .split("/")
    .map(encodeURIComponent)
    .join("/")}` as Route
}

export function ProjectList({
  projects,
  variant = "default",
}: {
  projects: ProjectEntry[]
  variant?: "default" | "compact"
}) {
  return (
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
            variant={variant}
          />
        </li>
      ))}
    </ul>
  )
}
