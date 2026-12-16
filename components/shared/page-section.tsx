import { Heading } from "@/components/ui/heading"
import { Section } from "@/components/ui/section"
import { SubHeading } from "@/components/ui/sub-heading"
import { StarIcon } from "@phosphor-icons/react/ssr"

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
      <div className="space-y-5">
        <Heading>{title}</Heading>
        {description && <SubHeading>{description}</SubHeading>}
      </div>
      {children}

      <div className="flex items-center justify-center gap-2 pt-6 pb-4 text-muted-primary">
        <StarIcon
          size={24}
          weight="duotone"
          className="size-4 text-green-500"
        />
        <StarIcon
          size={24}
          weight="duotone"
          className="size-4 text-orange-500"
        />
        <StarIcon
          size={24}
          weight="duotone"
          className="size-4 text-amber-500"
        />
      </div>
    </Section>
  )
}
