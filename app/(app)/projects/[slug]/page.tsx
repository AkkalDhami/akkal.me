import { MdxDetailPage } from "@/components/shared/mdx-detail-page"
import { ShareMenu } from "@/components/ui/share-menu"
import { Button } from "@/components/ui/button"
import { getProjectBySlug, getProjects } from "@/lib/docs"
import { absoluteUrl, createMetadata } from "@/lib/site"
import { ProjectImageSlider } from "@/components/projects/project-image-slider"
import { TechStack } from "@/components/shared/tech-stack"
import type { Metadata, Route } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { GithubLogoIcon, LinkIcon } from "@phosphor-icons/react/ssr"

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

function getProjectPath(slug: string) {
  return `/projects/${slug.split("/").map(encodeURIComponent).join("/")}`
}

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) {
    return {}
  }

  return createMetadata({
    title: project.metadata.title,
    description: project.metadata.description,
    path: getProjectPath(project.slug),
    image: project.metadata.image,
    imageAlt: `${project.metadata.title} project preview`,
    imageLabel: "Project",
    keywords: [...project.metadata.technologies, "software project"],
    type: "article",
  })
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) {
    notFound()
  }

  const projectUrl = absoluteUrl(getProjectPath(project.slug))
  const images = project.metadata.images
  console.log({ images })
  return (
    <MdxDetailPage
      id="projects"
      title={project.metadata.title}
      description={project.metadata.description}
      source={project.content}
      breadcrumbs={
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link
                href="/projects"
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                Projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {project.metadata.title}
            </li>
          </ol>
        </nav>
      }
      actions={
        <>
          {project.metadata.liveUrl && (
            <Button
              render={
                <Link
                  href={project.metadata.liveUrl as Route}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              variant="outline"
              size="sm"
            >
              Live site
              <LinkIcon size={22} weight="duotone" />
            </Button>
          )}
          {project.metadata.githubUrl && (
            <Button
              render={
                <Link
                  href={project.metadata.githubUrl as Route}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              variant="outline"
              size="sm"
            >
              GitHub
              <GithubLogoIcon size={22} weight="duotone" />
            </Button>
          )}
          <ShareMenu title={project.metadata.title} url={projectUrl} />
        </>
      }
      headerContent={
        <div className="mt-8 space-y-6">
          {images.length > 0 && (
            <ProjectImageSlider
              images={images}
              title={project.metadata.title}
            />
          )}
          {project.metadata.technologies.length > 0 && (
            <TechStack
              technologies={project.metadata.technologies}
              variant="badges"
            />
          )}
        </div>
      }
    />
  )
}
