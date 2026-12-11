import { Heading } from "@/components/ui/heading"
import { Section } from "@/components/ui/section"
import { SubHeading } from "@/components/ui/sub-heading"

export function PageSection({
  children,
  description,
  title,
  ...props
}: {
  title: string
  description?: string
  children?: React.ReactNode
} & React.ComponentProps<"section">) {
  return (
    <Section {...props}>
      <div className="space-y-4">
        <Heading>{title}</Heading>
        {description && <SubHeading>{description}</SubHeading>}
      </div>
      {children}
    </Section>
  )
}
