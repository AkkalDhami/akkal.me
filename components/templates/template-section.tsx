import { PageSection } from "@/components/shared/page-section"
import { GITHUB_REPO_URL, GITHUB_URL, PORTFOLIO_URL } from "@/lib/constants"
import type { ProjectMetadata } from "@/lib/docs"
import { TemplateCard } from "@/components/templates/template-card"

export type ITemplate = Pick<ProjectMetadata, "githubUrl" | "liveUrl"> & {
  title: string
  description: string
  thumbnail: string
  technologies: string[]
}

export const TEMPLATE_DATA: ITemplate[] = [
  {
    title: "Minimalistic Portfolio",
    description:
      "A portfolio showcasing my projects, technical writing, and software engineering work.",
    thumbnail: "/templates/temp-9.png",
    githubUrl: GITHUB_REPO_URL,
    liveUrl: PORTFOLIO_URL,
    technologies: [
      "Nextjs",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Shadcn",
    ],
  },
  {
    title: "Minimal Portfolio",
    description:
      "A modern portfolio showcasing scalable web applications, clean UI, and developer-focused solutions.",
    thumbnail: "/templates/temp-8.png",
    githubUrl: `${GITHUB_URL}/minimal-portfolio`,
    liveUrl: "https://akkal.com.np",
    technologies: ["Nextjs", "React", "TypeScript", "Tailwind CSS", "Shadcn"],
  },
  {
    title: "Clean Personal Portfolio",
    description:
      "A lightweight and elegant personal portfolio template focused on simplicity, speed, and intuitive design.",
    thumbnail: "/templates/temp-2.png",
    githubUrl: `${GITHUB_URL}/minimal-portfolio-template`,
    liveUrl: "https://akkal-min-portfolio.vercel.app",
    technologies: [
      "Nextjs",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Shadcn",
    ],
  },
  {
    title: "Redesigned Landing Page",
    description:
      "A redesigned landing page for sambad.io featuring a clean, responsive, and user-focused experience.",
    thumbnail: "/templates/temp-7.png",
    githubUrl: `${GITHUB_URL}/sambad-landing-page`,
    liveUrl: "https://sambaad.vercel.app",
    technologies: [
      "Nextjs",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Shadcn",
    ],
  },
  {
    title: "Designer Portfolio",
    description:
      "A modern portfolio website built to showcase projects, experience, skills, and technical expertise with a clean and minimal design.",
    thumbnail: "/templates/temp-3.png",
    githubUrl: `${GITHUB_URL}/designer-minimal-portfolio`,
    liveUrl: "https://designer-minimal-portfolio.vercel.app",
    technologies: [
      "Nextjs",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn",
      "Motion",
    ],
  },
  {
    title: "Minimal Developer Portfolio",
    description:
      "A sleek developer portfolio with modern UI, subtle animations, and responsive design.",
    thumbnail: "/templates/temp-1.png",
    githubUrl: `${GITHUB_URL}/akkal-dhami`,
    liveUrl: "https://akkal.vercel.app",
    technologies: [
      "Nextjs",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn",
      "Motion",
    ],
  },

  {
    title: "Retro-Inspired Portfolio",
    description:
      "A retro-inspired portfolio for developers to showcase their work.",
    thumbnail: "/templates/temp-6.png",
    githubUrl: `${GITHUB_URL}/8bit-portfolio-template`,
    liveUrl: "https://8bit-portfolio-template.vercel.app",
    technologies: [
      "Nextjs",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn",
      "Motion",
    ],
  },
  {
    title: "Terminal-Style Portfolio",
    description:
      "A unique terminal-inspired portfolio experience with interactive UI and a developer-focused aesthetic.",
    thumbnail: "/templates/temp-5.png",
    githubUrl: `${GITHUB_URL}/terminal-portfolio`,
    liveUrl: "https://terminal-portfolio-akkal.vercel.app",
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Classic Minimal Portfolio",
    description:
      "A modern yet classic portfolio template built with clean layouts, smooth interactions, and responsive design.",
    thumbnail: "/templates/temp-4.png",
    githubUrl: `${GITHUB_URL}/Portfolio`,
    liveUrl: "https://akkal2.vercel.app",
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
  },
]

export function TemplateSection({
  variant = "default",
}: {
  variant?: "default" | "compact"
}) {
  return (
    <PageSection
      id="templates"
      title="Templates"
      description="A collection of my templates, showcasing my design and development skills."
      className="space-y-6"
    >
      <ul className="grid grid-cols-1 gap-4">
        {TEMPLATE_DATA.map((template, index) => (
          <li key={`${template.title}-${index}`}>
            <TemplateCard template={template} variant={variant} />
          </li>
        ))}
      </ul>
    </PageSection>
  )
}
