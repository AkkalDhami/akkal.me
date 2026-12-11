"use client"

import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

import { useSyncExternalStore } from "react"
import { Button } from "@/components/ui/button"
import { MoonIcon, SunIcon } from "@phosphor-icons/react"

const subscribe = () => () => {}
const getSnapshot = () => true
const getServerSnapshot = () => false

export function ThemeToggle({ className }: { className?: string }) {
  const { systemTheme, theme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )

  const currentTheme = theme === "system" ? systemTheme : theme
  const isDark = mounted && currentTheme === "dark"

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <Button
      onClick={toggleTheme}
      variant="ghost"
      size={"icon-sm"}
      className={cn(
        "relative text-muted-foreground hover:bg-transparent hover:text-foreground dark:hover:bg-transparent",
        className
      )}
      aria-label="Toggle theme"
    >
      <div
        key={isDark ? "dark" : "light"}
        className="flex items-center justify-center"
      >
        {isDark ? (
          <SunIcon
            size={20}
            strokeWidth="2px"
            weight="duotone"
            className="size-4"
          />
        ) : (
          <MoonIcon
            size={20}
            strokeWidth="2px"
            weight="duotone"
            className="size-4"
          />
        )}
      </div>
    </Button>
  )
}
