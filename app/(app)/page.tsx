import { HeroSection } from "@/components/home/hero-section"
import { Header } from "@/components/layouts/header"
import { Navbar } from "@/components/layouts/navbar"
import { Container } from "@/components/ui/container"

export default function Page() {
  return (
    <Container>
      <Header />
      <Navbar />
      <HeroSection />
    </Container>
  )
}
