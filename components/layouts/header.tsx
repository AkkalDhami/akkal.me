import { Heading } from "@/components/ui/heading"
import { Profile } from "@/components/shared/profile"

export function Header() {
  return (
    <header className="mx-auto max-w-2xl space-y-4">
      <Profile />
      <Heading as="h1" className="font-serif">
        Akkal Dhami
      </Heading>
    </header>
  )
}
