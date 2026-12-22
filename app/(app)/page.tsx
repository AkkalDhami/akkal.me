import { AboutSection } from "@/components/home/about-section"
import {
  PageSection,
  PageSectionFooter,
} from "@/components/shared/page-section"
import { ProjectList } from "@/components/projects/project-list"
import { TemplateSection } from "@/components/templates/template-section"
import { Container } from "@/components/ui/container"
import { getProjects } from "@/lib/docs"
import {
  createMetadata,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  PROFILE_PAGE_JSON_LD,
} from "@/lib/site"
import { WritingSection } from "@/components/home/writing-section"
import { GitHubActivitySection } from "@/components/shared/github-activity-section"
import { NepalFlag } from "@/components/ui/nepal-flag"

export const metadata = createMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  image: "/images/og.png",
  imageAlt: "About Akkal Dhami",
  imageDimensions: { width: 1267, height: 843 },
  absoluteTitle: true,
})

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PROFILE_PAGE_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <Container>
        <AboutSection />
        <PageSection
          id="projects"
          title="Projects"
          description="A selection of projects I've built and contributed to."
        >
          <ProjectList projects={getProjects()} variant="compact" />
        </PageSection>
        <TemplateSection variant="compact" />
        <PageSection
          id="github-activity"
          title="GitHub Activity"
          description="A summary of my github contributions over the years."
        >
          <GitHubActivitySection username="akkaldhami" />
        </PageSection>
        <WritingSection section="writing" />
        <NepalFlag className="mb-6" />
        <PageSectionFooter className="mb-14" />
      </Container>
    </>
  )
}
