import { Container } from "@/components/ui/container"
import { PageSection } from "@/components/shared/page-section"
import { Writings } from "@/components/shared/writing"
import { createMetadata } from "@/lib/site"
import { redirect } from "next/navigation"

export const metadata = createMetadata({
  title: "Writing",
  description:
    "Read articles and notes by Akkal Dhami about software development, web technologies, and engineering.",
  path: "/writing",
  imageLabel: "Software engineering writing",
  keywords: ["software engineering articles", "developer writing"],
})

export default function WritingPage() {
  return redirect("/docs/writing")

  return (
    <Container>
      <PageSection
        id="writing"
        title="Writing"
        description="Technical articles and notes on backend engineering and software development."
        className="space-y-6"
      >
        <Writings />
      </PageSection>
    </Container>
  )
}
