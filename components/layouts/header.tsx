import { Heading } from "@/components/ui/heading"
import { Profile } from "../shared/profile"

export function Header() {
  return (
    <div className="space-y-5">
      <Profile />
      <Heading as="h1">Akkal Dhami</Heading>
    </div>
  )
}
