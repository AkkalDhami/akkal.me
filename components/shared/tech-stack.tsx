"use client"

import { motion, useReducedMotion, type Variants } from "motion/react"
import { Badge } from "@/components/ui/badge"
import { getIconForLanguageExtension } from "@/components/docs/icons"

type TechStackProps = {
  technologies: string[]
  variant?: "icons" | "badges"
  label?: string
}

export function TechStack({
  technologies,
  variant = "badges",
  label = "Technologies",
}: TechStackProps) {
  const shouldReduceMotion = useReducedMotion()
  const transition = {
    duration: shouldReduceMotion ? 0 : 0.18,
    ease: "easeOut" as const,
  }
  const itemVariants: Variants = {
    rest: { width: 36 },
    expanded: { width: "auto", transition },
  }
  const labelVariants: Variants = {
    rest: { width: 0, opacity: 0, marginLeft: 0 },
    expanded: { width: "auto", opacity: 1, marginLeft: 6, transition },
  }

  if (technologies.length === 0) {
    return null
  }

  return (
    <ul
      aria-label={label}
      className="flex flex-wrap items-center gap-2"
      data-variant={variant}
    >
      {technologies.map((technology) => {
        const iconName = technology.replace(/[.\s]/g, "")
        const icon = getIconForLanguageExtension({
          name: iconName,
          extension: iconName.toLowerCase(),
          className: "size-3.5",
        })

        if (variant === "badges") {
          return (
            <li key={technology}>
              <Badge variant="stack" className="">
                <span
                  aria-hidden="true"
                  className="flex size-5 shrink-0 items-center justify-center"
                >
                  {icon}
                </span>
                {technology}
              </Badge>
            </li>
          )
        }

        return (
          <motion.li
            key={technology}
            aria-label={technology}
            tabIndex={0}
            initial="rest"
            whileHover="expanded"
            whileFocus="expanded"
            variants={itemVariants}
            transition={transition}
            className="flex size-8 items-center overflow-hidden rounded-full border border-border bg-muted/60 px-2 text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span
              aria-hidden="true"
              className="flex size-5 shrink-0 items-center justify-center"
            >
              {icon}
            </span>
            <motion.span
              aria-hidden="true"
              variants={labelVariants}
              className="overflow-hidden text-xs font-medium whitespace-nowrap"
            >
              {technology}
            </motion.span>
          </motion.li>
        )
      })}
    </ul>
  )
}
