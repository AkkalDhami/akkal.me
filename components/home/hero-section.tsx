import { PageSection } from "@/components/shared/page-section"
import { AboutSection } from "./about-section"
import { LOCATION, NAME } from "@/lib/constants"

export function HeroSection() {
  return (
    <PageSection
      id="hero-section"
      title={`Hi, I’m ${NAME}`}
      description={`Full-stack Developer and second-year BSc.CSIT student based in ${LOCATION}.`}
    >
      <AboutSection />
    </PageSection>
  )
}
