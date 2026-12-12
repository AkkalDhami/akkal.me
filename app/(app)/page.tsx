import { AboutSection } from "@/components/home/about-section"
import { Container } from "@/components/ui/container"
import {
  createMetadata,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  PROFILE_PAGE_JSON_LD,
} from "@/lib/site"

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
      </Container>
    </>
  )
}
