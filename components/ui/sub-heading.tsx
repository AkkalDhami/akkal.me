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
        "max-w-2xl font-sans text-base leading-relaxed font-normal text-muted-foreground trim-both",
        Tag === "h3" && "text-lg font-medium text-foreground",
        Tag === "h4" && "text-base font-medium text-foreground",
        Tag === "h5" && "text-sm font-normal text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
