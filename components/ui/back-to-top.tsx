"use client"

import { useEffect, useState } from "react"
import { Button } from "./button"

import { ArrowUpIcon } from "@phosphor-icons/react"

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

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
      <div className="fixed right-8 bottom-12 z-40">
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
