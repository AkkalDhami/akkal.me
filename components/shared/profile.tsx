import { cn } from "cn";
import Image from "next/image";

export function Profile({ className }: { className?: string }) {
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
