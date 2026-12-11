import { Heading } from "@/components/ui/heading"
import { Profile } from "@/components/shared/profile"

export function Header() {
  return (
    <header className="space-y-5 max-w-2xl mx-auto">
      <Profile />
      <Heading as="h1">Akkal Dhami</Heading>
    </header>
  )
}
