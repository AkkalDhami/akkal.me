"use client"

import Image, { type ImageProps } from "next/image"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react"
import { createPortal } from "react-dom"
import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import { XIcon } from "@phosphor-icons/react"
import { cn } from "cn"

type ImageZoomProps = {
  src: ImageProps["src"]
  alt: string
  children: ReactNode
  className?: string
}

export function ImageZoom({ src, alt, children, className }: ImageZoomProps) {
  const [open, setOpen] = useState(false)
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null
  )
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const shouldReduceMotion = useReducedMotion()
  const duration = shouldReduceMotion ? 0 : 0.18
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 4 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.14, ease: "easeOut" },
    },
  }
  const backdropVariants: Variants = {
    hidden: { opacity: 0, transition: { duration } },
    visible: { opacity: 1, transition: { duration } },
  }
  const dialogVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0.94,
      filter: "blur(10px)",
      transition: { duration, ease: "easeOut" },
    },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration,
        ease: "easeOut",
        staggerChildren: shouldReduceMotion ? 0 : 0.035,
      },
    },
  }

  useEffect(() => {
    if (!open || !portalContainer) {
      return
    }

    const previousOverflow = document.body.style.overflow
    const trigger = triggerRef.current
    document.body.style.overflow = "hidden"

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
      } else if (event.key === "Tab") {
        event.preventDefault()
        closeRef.current?.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", handleKeyDown)
      trigger?.focus()
    }
  }, [open, portalContainer])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-label={`Zoom image${alt ? `: ${alt}` : ""}`}
        onClick={() => {
          setPortalContainer(document.body)
          setOpen(true)
        }}
        className={cn(
          "group/image-zoom relative inline-block max-w-full cursor-zoom-in border-0 bg-transparent p-0 text-inherit focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
          className
        )}
      >
        {children}
      </button>

      {portalContainer &&
        createPortal(
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="image-zoom-backdrop"
                variants={backdropVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                onClick={(event) => {
                  if (event.target === event.currentTarget) {
                    setOpen(false)
                  }
                }}
                className="fixed inset-0 z-100 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={titleId}
                  variants={dialogVariants}
                  onClick={(event) => event.stopPropagation()}
                  className="relative flex max-h-[90vh] max-w-[94vw] flex-col items-center gap-3"
                >
                  <motion.p
                    id={titleId}
                    variants={itemVariants}
                    className="sr-only"
                  >
                    {alt || "Image preview"}
                  </motion.p>
                  <motion.button
                    ref={closeRef}
                    type="button"
                    aria-label="Close image preview"
                    variants={itemVariants}
                    onClick={() => setOpen(false)}
                    className="absolute -top-11 right-0 z-10 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:bg-black/70 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                  >
                    <XIcon aria-hidden="true" className="size-5" />
                  </motion.button>
                  <motion.div
                    variants={itemVariants}
                    className="relative h-[min(84vh,56rem)] w-[min(92vw,80rem)] overflow-hidden rounded-md"
                  >
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      sizes="92vw"
                      unoptimized
                      className="object-contain"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          portalContainer
        )}
    </>
  )
}
