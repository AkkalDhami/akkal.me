import type { Icon as PhosphorIcon } from "@phosphor-icons/react"

interface StatProps {
  icon?: PhosphorIcon
  label: string
  value: number
}

export default function Stat({ icon: Icon, label, value }: StatProps) {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground select-none">
      {Icon && <Icon size={16} weight="duotone" />}
      {label}: <span className="font-medium text-foreground">{value}</span>
    </p>
  )
}
