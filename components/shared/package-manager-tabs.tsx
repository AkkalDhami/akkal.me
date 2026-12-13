"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

import { useConfig } from "@/hooks/use-config"
import { CopyButton } from "@/components/docs/copy-button"
import { useEffect, useState } from "react"
import { getPackageManagerIcon, PackageManager } from "@/components/docs/icons"
import { IconSwap, IconSwapItem } from "@/components/ui/icon-swap"

const pkgManagers = ["pnpm", "npm", "bun", "yarn"]

export function PackageManagerTabs({
  command = "",
  className,
}: {
  command: string
  className?: string
}) {
  const { packageManager, setPackageManager } = useConfig()
  const [cmd, setCmd] = useState("")

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCmd(convertNpmCommand(command)[packageManager])
  }, [command, packageManager])

  function onChangePackageManager(pkgManager: PackageManager) {
    setPackageManager(pkgManager)
  }

  const Icon = getPackageManagerIcon(packageManager, "size-4")

  return (
    <Tabs
      value={packageManager}
      className={cn(
        "not-typeset max-w-code relative mt-5 w-full rounded-lg border bg-background py-2 ring-2 ring-muted dark:ring-muted/50",
        className
      )}
    >
      <CopyButton
        text={cmd}
        docs={false}
        className="absolute right-2.5 bottom-2.5 z-20 text-xs"
      />

      <TabsList
        variant={"line"}
        className={cn(
          "relative w-full justify-start border-b bg-transparent pb-2 pl-4"
        )}
      >
        <div className="flex items-center gap-4">
          <IconSwap>
            <IconSwapItem
              className="mr-4 flex items-center gap-3"
              key={packageManager}
            >
              {Icon}
            </IconSwapItem>
          </IconSwap>

          {pkgManagers.map((m) => {
            return (
              <TabsTrigger
                key={m}
                value={m}
                className={cn("pb-1.5")}
                onClick={() => onChangePackageManager(m as PackageManager)}
              >
                {m}
              </TabsTrigger>
            )
          })}
        </div>
      </TabsList>

      {pkgManagers.map((key) => {
        return (
          <TabsContent key={key} value={key}>
            <pre
              className={cn(
                "max-w-[calc(100%-50px)] scrollbar-none overflow-x-auto overscroll-x-contain px-4 pt-2 pb-2"
              )}
            >
              <code className="not-typeset font-mono! text-sm leading-none text-muted-foreground">
                {cmd}
              </code>
            </pre>
          </TabsContent>
        )
      })}
    </Tabs>
  )
}

// Thanks https://chanhdai.com/components/code-block-command

type ConvertNpmCommandResult = {
  pnpm: string
  yarn: string
  npm: string
  bun: string
}

export function convertNpmCommand(npmCommand: string): ConvertNpmCommandResult {
  // npm install
  if (npmCommand.startsWith("npm install")) {
    return {
      pnpm: npmCommand.replaceAll("npm install", "pnpm add"),
      yarn: npmCommand.replaceAll("npm install", "yarn add"),
      npm: npmCommand,
      bun: npmCommand.replaceAll("npm install", "bun add"),
    }
  }

  // npx create- (must be checked before generic npx)
  if (npmCommand.startsWith("npx create-")) {
    return {
      pnpm: npmCommand.replace("npx create-", "pnpm create "),
      yarn: npmCommand.replace("npx create-", "yarn create "),
      npm: npmCommand,
      bun: npmCommand.replace("npx", "bunx --bun"),
    }
  }

  // npm create
  if (npmCommand.startsWith("npm create")) {
    return {
      pnpm: npmCommand.replace("npm create", "pnpm create"),
      yarn: npmCommand.replace("npm create", "yarn create"),
      npm: npmCommand,
      bun: npmCommand.replace("npm create", "bun create"),
    }
  }

  // npx (general)
  if (npmCommand.startsWith("npx")) {
    return {
      pnpm: npmCommand.replace("npx", "pnpm dlx"),
      yarn: npmCommand.replace("npx", "yarn dlx"),
      npm: npmCommand,
      bun: npmCommand.replace("npx", "bunx --bun"),
    }
  }

  // npm run
  if (npmCommand.startsWith("npm run")) {
    return {
      pnpm: npmCommand.replace("npm run", "pnpm"),
      yarn: npmCommand.replace("npm run", "yarn"),
      npm: npmCommand,
      bun: npmCommand.replace("npm run", "bun"),
    }
  }

  return {
    pnpm: npmCommand,
    yarn: npmCommand,
    npm: npmCommand,
    bun: npmCommand,
  }
}
