"use client"

import type { Route } from "next"
import * as React from "react"
import { useRouter, usePathname } from "next/navigation"
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
} from "@/components/ui/command"
import { menuItems } from "@/lib/menu-items"

type CommandItemData = {
  label: string
  href: string
}

export function CommandMenu({ items }: { items: CommandItemData[] }) {
  const [isOpen, setIsOpen] = React.useState(false)
  const router = useRouter()
  const pathname = usePathname()

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === "k") {
        event.preventDefault()
        setIsOpen(true)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  const handleSelect = (href: string) => {
    router.push(href as Route)
    setIsOpen(false)
  }

  const activeHref = pathname

  return (
    <Command className={"bg-transparent"}>
      <CommandDialog
        open={isOpen}

        onOpenChange={setIsOpen}
        className="w-[calc(100%-1rem)] max-w-none sm:max-w-xl"
      >
        <CommandInput
          placeholder="Type a command or search..."
          inputGroupClassName="h-10! rounded-none! border-x-0! border-t-0! border-b! border-border/60! bg-transparent! shadow-none! ring-0! focus-within:ring-0! dark:bg-transparent!"
          className="h-full min-w-0 flex-1 bg-transparent px-0 outline-none"
        />
        <CommandList>
          <CommandGroup heading="Navigation">
            {menuItems.map((item) => {
              const isActive = item.href === activeHref
              return (
                <CommandItem
                  key={item.href}
                  onSelect={() => handleSelect(item.href)}
                  className={isActive ? "bg-muted" : ""}
                >
                  <span className="flex-1">{item.label}</span>
                </CommandItem>
              )
            })}
          </CommandGroup>

          <CommandSeparator />
          <CommandGroup heading="Pages">
            {items.map((item) => {
              const isActive = item.href === activeHref
              return (
                <CommandItem
                  key={item.href}
                  onSelect={() => handleSelect(item.href)}
                  className={isActive ? "bg-muted" : ""}
                >
                  <span className="flex-1">{item.label}</span>
                  <CommandShortcut>{item.href}</CommandShortcut>
                </CommandItem>
              )
            })}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Writing">
            {items
              .filter((item) => item.href.startsWith("/docs/writing/"))
              .map((item) => (
                <CommandItem
                  key={item.href}
                  onSelect={() => handleSelect(item.href)}
                >
                  <span className="flex-1">{item.label}</span>
                  <CommandShortcut>{item.href}</CommandShortcut>
                </CommandItem>
              ))}
          </CommandGroup>

          <CommandGroup heading="Operating Systems">
            {items
              .filter((item) => item.href.startsWith("/docs/os/"))
              .map((item) => (
                <CommandItem
                  key={item.href}
                  onSelect={() => handleSelect(item.href)}
                >
                  <span className="flex-1">{item.label}</span>
                  <CommandShortcut>{item.href}</CommandShortcut>
                </CommandItem>
              ))}
          </CommandGroup>

          <CommandGroup heading="Projects">
            <CommandItem onSelect={() => handleSelect("/projects")}>
              <span className="flex-1">All Projects</span>
              <CommandShortcut>/projects</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          <CommandGroup heading="Other">
            <CommandItem onSelect={() => handleSelect("/playbook")}>
              <span className="flex-1">Playbook</span>
              <CommandShortcut>/playbook</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => handleSelect("/templates")}>
              <span className="flex-1">Templates</span>
              <CommandShortcut>/templates</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          <CommandEmpty>No results found.</CommandEmpty>
        </CommandList>
      </CommandDialog>
    </Command>
  )
}
