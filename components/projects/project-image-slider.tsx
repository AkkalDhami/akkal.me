"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react"
import { ImageZoom } from "@/components/shared/image-zoom"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { BrowserThumbnail } from "@/components/shared/browser-thumbnail"

type ProjectImageSliderProps = {
  images: string[]
  title: string
}

export function ProjectImageSlider({ images, title }: ProjectImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (images.length === 0) {
    return null
  }

  const image = images[activeIndex]
  const updateIndex = (index: number) => {
    setActiveIndex((index + images.length) % images.length)
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-4/3 overflow-hidden rounded-xl border bg-muted">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={image}
            initial={{ opacity: 0, x: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -8, filter: "blur(4px)" }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <ImageZoom
              src={image}
              alt={`${title} image ${activeIndex + 1}`}
              className="absolute inset-0 h-full w-full"
            >
              <BrowserThumbnail
                src={image}
                priority={activeIndex === 0}
                alt={`${title} preview`}
                url={`/projects/${title.toLowerCase().replace(/\s+/g, "-")}`}
              />
              {/* <Image
                src={image}
                alt={`${title} image ${activeIndex + 1}`}
                fill
                sizes="(max-width: 42rem) 100vw, 42rem"
                className="object-cover"
                priority={activeIndex === 0}
              /> */}
            </ImageZoom>
          </motion.div>
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Previous project image"
            onClick={() => updateIndex(activeIndex - 1)}
          >
            <ArrowLeftIcon aria-hidden="true" />
          </Button>
          <Slider
            aria-label="Project images"
            className="min-w-0 flex-1"
            min={0}
            max={images.length - 1}
            step={1}
            value={[activeIndex]}
            onValueChange={(value) => {
              const nextIndex = Array.isArray(value) ? value[0] : value
              if (typeof nextIndex === "number") {
                setActiveIndex(nextIndex)
              }
            }}
          />
          <span
            aria-live="polite"
            className="min-w-10 text-right text-xs text-muted-foreground tabular-nums"
          >
            {activeIndex + 1}/{images.length}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Next project image"
            onClick={() => updateIndex(activeIndex + 1)}
          >
            <ArrowRightIcon aria-hidden="true" />
          </Button>
        </div>
      )}
    </div>
  )
}
