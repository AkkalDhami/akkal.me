import { cn } from "cn"

type SubHeadingProps = {
  as?: "p" | "h3" | "h4" | "h5"
} & React.HTMLAttributes<HTMLElement>

export function SubHeading({
  as: Tag = "p",
  className,
  children,
  ...props
}: SubHeadingProps) {
  return (
    <Tag
      className={cn(
        "max-w-2xl font-sans text-sm font-normal text-muted-foreground trim-both sm:text-base",
        Tag === "h3" && "text-base font-medium text-foreground sm:text-lg",
        Tag === "h4" && "text-sm font-medium text-foreground sm:text-base",
        Tag === "h5" && "text-xs font-normal text-muted-foreground sm:text-sm",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
