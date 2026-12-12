import { cn } from "cn"
import Image from "next/image"
import Link from "next/link"

export function Profile({
  className,
  size = "lg",
}: {
  className?: string
  size?: "sm" | "md" | "lg"
}) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-block rounded-full border border-border ring-2 ring-primary-foreground",
        className
      )}
    >
      <Image
        alt="Profile Image"
        width={70}
        height={70}
        src={"/images/profile.png"}
        className={cn("hidden size-12 rounded-full bg-cover")}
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
        className={cn(
          "rounded-full bg-cover",
          size === "sm" && "size-8",
          size === "md" && "size-10",
          size === "lg" && "size-12"
        )}
      />
    </Link>
  )
}
