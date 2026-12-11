import { Heading } from "@/components/ui/heading"
import { Section } from "@/components/ui/section"
import { SubHeading } from "@/components/ui/sub-heading"
import { cn } from "cn"
import Image from "next/image"

export function HeroSection() {
  return (
    <Section>
      <div className="space-y-5">
        <Profile />
        <Heading as="h1">Akkal Dhami</Heading>
        <SubHeading>
          I design scalable web systems focused on performance, maintainability,
          and real-world impact.
        </SubHeading>
      </div>
    </Section>
  )
}

function Profile({ className }: { className?: string }) {
  return (
    <>
      <Image
        alt="Profile Image"
        width={70}
        height={70}
        src={"/images/profile.png"}
        className={cn("hidden size-12 rounded-full bg-cover", className)}
      />
      <Image
        alt="Profile Image"
        width={70}
        height={70}
        src={"/images/profile-light.png"}
        className={cn(
          "hidden size-12 rounded-full bg-cover dark:hidden",
          className
        )}
      />
      <Image
        alt="Profile Image"
        width={70}
        height={70}
        src={"/images/profile-dark.png"}
        className={cn("size-12 rounded-full bg-cover", className)}
      />
    </>
  )
}
