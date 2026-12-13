"use client"

import { useEffect, useState } from "react"
import { Button } from "./button"

import { ArrowUpIcon } from "@phosphor-icons/react"
import { usePathname } from "next/navigation"
import { cn } from "cn"

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    isVisible && (
      <div
        className={cn(
          "fixed right-8 bottom-16 z-40",
          (pathname.includes("/docs/") || pathname.includes("/projects/")) &&
            "bottom-26 sm:bottom-16"
        )}
      >
        <Button
          variant="secondary"
          size="icon"
          onClick={() => {
            scrollToTop()
          }}
          className="border backdrop-blur-md hover:bg-muted"
          aria-label="Back to top"
        >
          <ArrowUpIcon className="size-4" />
        </Button>
      </div>
    )
  )
}
