"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  ExportIcon,
  LinkIcon,
  DotsThreeIcon,
  LinkedinLogoIcon,
  XLogoIcon,
} from "@phosphor-icons/react"
import { toast } from "@/components/ui/toast"
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

export type ShareMenuProps = {
  /** Title passed to the native share sheet. */
  title: string
  /** URL to share. Relative URLs are resolved against the current origin. */
  url: string
}

export function ShareMenu({ title, url }: ShareMenuProps) {
  const { copy } = useCopyToClipboard({
    onCopySuccess: () => {
      toast({
        title: "Link copied",
        description: "Link copied to clipboard",
        type: "success",
      })
    },
  })

  const pathname = usePathname()

  const absoluteUrl = url.startsWith("http")
    ? url
    : typeof window !== "undefined"
      ? new URL(window.location.origin + pathname).toString()
      : url

  const urlEncoded = encodeURIComponent(absoluteUrl)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Share"
        render={
          <Button size={"icon-sm"} variant="outline" className="primary-ring">
            <ExportIcon weight="duotone" className="size-4" />
          </Button>
        }
      ></DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-fit rounded-lg"
        align="start"
        alignOffset={-6}
      >
        <DropdownMenuItem onClick={() => copy(absoluteUrl)}>
          <LinkIcon />
          Copy link
        </DropdownMenuItem>

        <DropdownMenuItem
          render={
            <Link
              href={`https://x.com/intent/tweet?url=${urlEncoded}`}
              target="_blank"
              rel="noopener"
            >
              <XLogoIcon weight="duotone" className="size-4" />
              Share on X
            </Link>
          }
        ></DropdownMenuItem>

        <DropdownMenuItem
          render={
            <Link
              href={`https://www.linkedin.com/sharing/share-offsite?url=${urlEncoded}`}
              target="_blank"
              rel="noopener"
            >
              <LinkedinLogoIcon weight="duotone" className="size-4" />
              Share on LinkedIn
            </Link>
          }
        ></DropdownMenuItem>

        {typeof navigator !== "undefined" && "share" in navigator && (
          <DropdownMenuItem
            onClick={(e) => {
              e.preventDefault() // Prevent the menu from closing
              navigator.share({ title, url: absoluteUrl }).catch(() => {})
            }}
          >
            <DotsThreeIcon weight="bold" />
            Other app
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
