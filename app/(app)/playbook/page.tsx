import { Container } from "@/components/ui/container"
import { PageSection } from "@/components/shared/page-section"
import { Writings } from "@/components/shared/writing"
import { createMetadata } from "@/lib/site"

export const metadata = createMetadata({
  title: "Playbook",
  description:
    "Read articles and notes by Akkal Dhami about software development, web technologies, and engineering.",
  path: "/playbook",
  imageLabel: "Software engineering playbook",
  keywords: ["software engineering articles", "developer writing"],
})

export default function page() {
  return (
    <Container>
      <PageSection
        id="playbook"
        title="Playbook"
        description="Read articles and notes by Akkal Dhami about software development, web technologies, and engineering."
        className="space-y-6"
      >
        <Writings />
      </PageSection>
    </Container>
  )
}
