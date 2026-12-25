/* eslint-disable react-hooks/immutability */
"use client"

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
} from "react"
import Link from "next/link"
import { motion, useAnimate } from "motion/react"
import { arc } from "motion"
import { cn } from "@/lib/utils"
import { Route } from "next"

const MotionLink = motion.create(Link)

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

export type BounceSidebarItem =
  | string
  | {
      label: string
      href?: string
      module?: boolean
    }
  | {
      label: string
      heading: true
    }

export type BounceSidebarProps = Omit<ComponentProps<"ul">, "onChange"> & {
  items: BounceSidebarItem[]
  value?: number
  defaultValue?: number
  onChange?: (index: number) => void
  dotColor?: string
}

export function BounceSidebar({
  items,
  value,
  defaultValue = 0,
  onChange,
  dotColor = "var(--primary)",
  className,
  ...props
}: BounceSidebarProps) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const activeIndex = value ?? internalValue

  const [dot, animate] = useAnimate<HTMLSpanElement>()
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const prevY = useRef<number | null>(null)

  const [dotSize, setDotSize] = useState(6)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const dpr = window.devicePixelRatio || 1
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDotSize(Math.round(6 * dpr) / dpr)
  }, [])

  useIsomorphicLayoutEffect(() => {
    let cancelled = false
    const snap = () => {
      const el = itemRefs.current[activeIndex]
      if (cancelled || !el || !dot.current) return
      const dpr = window.devicePixelRatio || 1
      const size = Math.round(6 * dpr) / dpr
      const toY =
        Math.round((el.offsetTop + el.offsetHeight / 2 - size / 2) * dpr) / dpr
      animate(dot.current, { x: 0, y: toY }, { duration: 0 })
      prevY.current = toY
      setReady(true)
    }

    snap()
    const raf = requestAnimationFrame(snap)
    document.fonts?.ready.then(snap)
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const el = itemRefs.current[activeIndex]
    if (!el || !dot.current) return

    const dpr = window.devicePixelRatio || 1
    const toY =
      Math.round((el.offsetTop + el.offsetHeight / 2 - dotSize / 2) * dpr) / dpr

    if (prevY.current === null) {
      animate(dot.current, { x: 0, y: toY }, { duration: 0 })
      prevY.current = toY
      return
    }

    const fromY = prevY.current
    const delta = toY - fromY
    prevY.current = toY
    if (delta === 0) return

    const distance = Math.abs(delta)
    const path = arc({
      strength: Math.min(0.8, 14 / distance),
      direction: delta > 0 ? "ccw" : "cw",
    })

    animate(
      dot.current,
      { x: 0, y: toY },
      { duration: 0.25, ease: "easeOut", path }
    )
  }, [activeIndex, animate, dot, dotSize])

  const select = (index: number) => {
    if (value === undefined) setInternalValue(index)
    onChange?.(index)
  }

  return (
    <ul
      data-slot="bounce-sidebar"
      className={cn("relative space-y-2.5 pl-6", className)}
      {...props}
    >
      <span
        ref={dot}
        aria-hidden
        className="absolute top-0 left-2 hidden rounded-full transition-opacity duration-150"
        style={{
          width: dotSize,
          height: dotSize,
          backgroundColor: dotColor,
          opacity: ready ? 1 : 0,
        }}
      />

      {(() => {
        let insideModule = false
        const markedItems = items.map((item) => {
          if (typeof item === "string") {
            return item
          }
          if ("heading" in item) {
            insideModule = false
            return item
          }
          const isModule = item.module === true
          let currentInsideModule: boolean
          if (isModule) {
            currentInsideModule = false
            insideModule = true
          } else {
            currentInsideModule = insideModule
          }
          return { ...item, insideModule: currentInsideModule }
        })

        return markedItems.map((item, index) => {
          const label = typeof item === "string" ? item : item.label

          if (typeof item !== "string" && "heading" in item) {
            return (
              <li
                key={`${index}-${label}`}
                ref={(el) => {
                  itemRefs.current[index] = el
                }}
                role="presentation"
                data-slot="bounce-sidebar-heading"
                className="line-clamp-1 text-xs font-medium tracking-[0.14em] text-muted-primary uppercase first:pt-0"
              >
                {label}
              </li>
            )
          }

          const href = typeof item === "string" ? undefined : item.href
          const isActive = index === activeIndex
          const itemClassName = cn(
            "line-clamp-1 flex w-full max-w-66 cursor-pointer items-center truncate rounded-lg text-left text-sm transition-colors duration-200 hover:text-primary",
            typeof item !== "string" && item.insideModule ? "pl-4" : "",
            isActive ? "text-foreground" : "text-foreground/50"
          )

          return (
            <li
              key={`${index}-${label}`}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
            >
              {href ? (
                <MotionLink
                  href={href as Route}
                  data-slot="bounce-sidebar-item"
                  data-active={isActive}
                  onClick={() => select(index)}
                  className={itemClassName}
                >
                  {label}
                </MotionLink>
              ) : (
                <motion.button
                  type="button"
                  data-slot="bounce-sidebar-item"
                  data-active={isActive}
                  onClick={() => select(index)}
                  className={itemClassName}
                >
                  {label}
                </motion.button>
              )}
            </li>
          )
        })
      })()}
    </ul>
  )
}
