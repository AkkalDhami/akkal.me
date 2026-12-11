import { cn } from "cn"
import Image from "next/image"
import Link from "next/link"

export function Profile({ className }: { className?: string }) {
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
        className={cn("size-12 rounded-full bg-cover")}
      />
    </Link>
  )
}
