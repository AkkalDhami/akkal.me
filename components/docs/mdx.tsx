import Link from "next/link"
import Image, { type ImageProps } from "next/image"
import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc"
import React, { type ComponentPropsWithoutRef, type ReactNode } from "react"
import { Route } from "next"
import { cn } from "cn"
import remarkGfm from "remark-gfm"
import { MDXCodeBlock } from "@/components/docs/mdx-code-block"
import { DocTopics } from "@/components/docs/doc-topics"
import { DocSectionStats } from "@/components/docs/doc-section-stats"
import { ImageZoom } from "@/components/shared/image-zoom"
import { PackageManagerTabs } from "@/components/shared/package-manager-tabs"
import { Kbd } from "@/components/ui/kbd"

import { Note, StickyNote } from "./note"
import { Output } from "./output"
import { getIconForLanguageExtension } from "./icons"

import { OSLayers } from "@/components/visuals/os-layers"
import { MemoryHierarchy } from "@/components/visuals/memory-hierarchy"
import { InstructionCycle } from "@/components/visuals/instruction-cycle"
import { SyscallFlow } from "@/components/visuals/syscall-flow"
import { BootProcess } from "@/components/visuals/boot-process"
import { KernelStructures } from "@/components/visuals/kernel-structures"
import { ProcessStates } from "@/components/visuals/process-states"
import { RequirementToDesign } from "@/components/visuals/requirement-to-design"
import { ForkExecWait } from "@/components/visuals/fork-exec-wait"
import { TimeSliceTradeoff } from "@/components/visuals/time-slice-tradeoff"
import { ContextSwitch } from "@/components/visuals/context-switch"
import { DnsResolutionFlow } from "@/components/visuals/dns-resolution-flow"
import { RequirementSorter } from "@/components/visuals/requirement-sorter"
import { CapacityCalculator } from "@/components/visuals/capacity-calculator"
import { ThreadsVsProcesses } from "@/components/visuals/threads-vs-processes"
import { ThreadPool } from "@/components/visuals/thread-pool"
import { IpcModels } from "@/components/visuals/ipc-models"
import { SecurityQuiz } from "@/components/quizzes/security-quiz"
import { SecurityControlsQuiz } from "@/components/quizzes/control-quiz"
import { SecurityPrinciplesQuiz } from "@/components/quizzes/principles-quiz"
import { AuthenticationQuiz } from "@/components/quizzes/authentication-quiz"
import { AuthRequestFlow } from "@/components/visuals/auth-request-flow"
import { LoginSessionFlow } from "@/components/visuals/login-session-flow"
import { PreemptionDemo } from "@/components/visuals/preemption-demo"
import { SchedulingMetrics } from "@/components/visuals/scheduling-metrics"
import { CryptoFlow } from "@/components/visuals/crypto-flow"
import { HashDemo } from "@/components/visuals/hash-demo"
import { CryptographyQuiz } from "@/components/quizzes/cryptography-quiz"
import { AlgorithmCompare } from "@/components/visuals/algorithm-compare"
import { AgingDemo } from "@/components/visuals/aging-demo"
import { ThreatsQuiz } from "@/components/quizzes/threats-quiz"
import { AttackFlow } from "@/components/visuals/attack-flow"
import { RoundRobinSim } from "@/components/visuals/round-robin-sim"
import { MlfqDemo } from "@/components/visuals/mlfq-demo"
import { GanttChart } from "@/components/shared/gantt-chart"
import { CfsSim } from "@/components/visuals/cfs-sim"
import { NiceShare } from "@/components/visuals/nice-share"
import { SchedulingPractice } from "@/components/visuals/scheduling-practice"
import { NetworkingBasicsQuiz } from "@/components/quizzes/networking-basics-quiz"
import { NetworkFlow } from "@/components/visuals/network-flow"
import { OsiQuiz } from "@/components/quizzes/osi-quiz"
import { Encapsulation } from "@/components/visuals/encapsulation"
import { OsiStack } from "@/components/visuals/osi-stack"
import { LayerExplorer } from "@/components/visuals/layer-explorer"
import { PacketJourney } from "@/components/visuals/packet-journey"
import { RaceStepper } from "@/components/visuals/race-stepper"
import { RaceSimulator } from "@/components/visuals/race-simulator"

type TableData = {
  headers: string[]
  rows: ReactNode[][]
}

function ResponsiveTable({
  children,
  ...props
}: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="typeset-scroll scroll-fade-x scrollbar-thin px-0.5">
      <table {...props}>{children}</table>
    </div>
  )
}

function Table({ data }: { data: TableData }) {
  const headers = data.headers.map((header, index) => (
    <th key={index}>{header}</th>
  ))
  const rows = data.rows.map((row, index) => (
    <tr key={index}>
      {row.map((cell, cellIndex) => (
        <td key={cellIndex}>{cell}</td>
      ))}
    </tr>
  ))

  return (
    <ResponsiveTable>
      <thead>
        <tr className="text-foreground">{headers}</tr>
      </thead>
      <tbody>{rows}</tbody>
    </ResponsiveTable>
  )
}

type AnchorProps = ComponentPropsWithoutRef<"a">

type CodeElementProps = {
  className?: string
  children?: ReactNode
  "data-meta"?: string
}

type MarkdownNode = {
  type: string
  meta?: string | null
  data?: {
    hProperties?: Record<string, unknown>
  }
  children?: MarkdownNode[]
}

function remarkCodeMeta() {
  return (tree: MarkdownNode) => {
    const visit = (node: MarkdownNode) => {
      if (node.type === "code" && node.meta) {
        node.data = {
          ...node.data,
          hProperties: {
            ...node.data?.hProperties,
            "data-meta": node.meta,
          },
        }
      }

      node.children?.forEach(visit)
    }

    visit(tree)
  }
}

function parseCodeMeta(meta: string) {
  const titleMatch = /(?:^|\s)title=(?:"([^"]*)"|'([^']*)'|([^\s]+))/.exec(meta)
  const highlightedLines = /\{([^}]+)\}/.exec(meta)?.[1]

  return {
    title: titleMatch?.[1] ?? titleMatch?.[2] ?? titleMatch?.[3],
    showLineNumbers: /(?:^|\s)showLineNumbers(?:\s|$)/.test(meta),
    highlightedLines: highlightedLines
      ? highlightedLines.split(",").flatMap((selection) => {
          const match = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(selection.trim())
          if (!match) {
            return []
          }

          const start = Number(match[1])
          const end = Number(match[2] ?? match[1])
          if (
            !Number.isSafeInteger(start) ||
            !Number.isSafeInteger(end) ||
            start < 1 ||
            end < start
          ) {
            return []
          }

          return [{ start, end }]
        })
      : [],
  }
}

type CodeCaptionProps = ComponentPropsWithoutRef<"figcaption"> & {
  "data-language"?: string
}

function CodeCaption(props: CodeCaptionProps) {
  const iconExtension = props["data-language"]
    ? getIconForLanguageExtension({ extension: props["data-language"] })
    : null

  return (
    <figcaption
      className={cn(
        "font-code not-typeset animate-fade-in-blur flex items-center gap-2 rounded-t-lg border-b px-4 py-2 text-base text-muted-foreground"
      )}
      {...props}
    >
      {iconExtension}
      {props.children}
    </figcaption>
  )
}

function MarkdownCodeBlock({ children }: ComponentPropsWithoutRef<"pre">) {
  if (!React.isValidElement<CodeElementProps>(children)) {
    return <pre>{children}</pre>
  }

  const { className, children: code, "data-meta": meta = "" } = children.props
  if (typeof code !== "string") {
    return <pre>{children}</pre>
  }

  const language = /\blanguage-([^\s]+)/.exec(className ?? "")?.[1] ?? "text"
  const { title, showLineNumbers, highlightedLines } = parseCodeMeta(meta)
  const icon = title
    ? getIconForLanguageExtension({
        extension: title.split(".").pop() ?? language,
        name: title,
        className: "size-3.5",
      })
    : null

  return (
    <MDXCodeBlock
      code={code}
      icon={icon}
      highlightedLines={highlightedLines}
      language={language}
      showLineNumbers={showLineNumbers}
      title={title}
    />
  )
}

function CustomLink(props: AnchorProps) {
  const href = props.href

  if (!href) {
    return <a {...props} />
  }

  if (href.startsWith("/")) {
    // Next's Link requires href: string, which we've narrowed above
    return (
      <Link {...props} href={href as Route}>
        {props.children}
      </Link>
    )
  }

  if (href.startsWith("#")) {
    return <a {...props} />
  }

  return <a target="_blank" rel="noopener noreferrer" {...props} />
}

function RoundedImage(props: ImageProps) {
  return (
    <ImageZoom src={props.src} alt={props.alt} className="mt-4">
      <Image
        {...props}
        alt={props.alt}
        className={cn("rounded-lg border", props.className)}
      />
    </ImageZoom>
  )
}

function MarkdownImage({
  src,
  alt = "",
  width,
  height,
  className,
  ...props
}: ComponentPropsWithoutRef<"img">) {
  if (typeof src !== "string" || !src) {
    throw new Error("MDX images require a string src attribute.")
  }

  const getDimension = (
    value: string | number | undefined,
    fallback: number
  ) => {
    const dimension = typeof value === "number" ? value : Number(value)
    return Number.isSafeInteger(dimension) && dimension > 0
      ? dimension
      : fallback
  }

  return (
    <ImageZoom src={src} alt={alt}>
      <Image
        {...props}
        src={src}
        alt={alt}
        width={getDimension(width, 1200)}
        height={getDimension(height, 800)}
        unoptimized
        className={cn("rounded-lg", className)}
      />
    </ImageZoom>
  )
}

function getTextContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node)
  }

  if (Array.isArray(node)) {
    return node.map(getTextContent).join("")
  }

  if (React.isValidElement<{ children?: ReactNode }>(node)) {
    return getTextContent(node.props.children)
  }

  return ""
}

function slugify(node: ReactNode): string {
  return getTextContent(node)
    .toLowerCase()
    .trim() // Remove whitespace from both ends of a string
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/&/g, "-and-") // Replace & with 'and'
    .replace(/[^\w\-]+/g, "") // Remove all non-word characters except for -
    .replace(/\-\-+/g, "-") // Replace multiple - with single -
}

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

function createHeading(level: HeadingLevel) {
  const Heading = ({ children }: { children?: ReactNode }) => {
    const slug = slugify(children)
    return React.createElement(
      `h${level}`,
      { id: slug },
      React.createElement(
        "a",
        {
          href: `#${slug}`,
          className: "no-underline hover:underline hover:underline-offset-4",
        },
        children
      )
    )
  }

  Heading.displayName = `Heading${level}`

  return Heading
}

function Code({ className, children }: CodeElementProps) {
  return (
    <code
      className={cn(
        "font-code not-typeset rounded bg-muted px-1 py-1 text-sm text-foreground ring ring-neutral-500/40 trim-both",
        className
      )}
    >
      {children}
    </code>
  )
}

function Blockquote({
  children,
  ...props
}: ComponentPropsWithoutRef<"blockquote">) {
  const childNodes = React.Children.toArray(children)
  const onlyChild = childNodes[0]
  const content =
    childNodes.length === 1 &&
    React.isValidElement<{ children?: ReactNode }>(onlyChild) &&
    onlyChild.type === "p"
      ? onlyChild.props.children
      : children

  return <blockquote {...props}>{content}</blockquote>
}

function Step({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      className={cn(
        "animate-fade-in-blur mt-8 mb-3 scroll-m-32 text-lg font-medium tracking-tight text-foreground",
        className
      )}
      {...props}
    />
  )
}

function Steps({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "animate-fade-in-blur steps mb-12 [counter-reset:step] md:ml-4 md:border-l md:pl-8 [&>h3]:step",
        className
      )}
      {...props}
    />
  )
}

const components = {
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  blockquote: Blockquote,
  table: ResponsiveTable,
  pre: MarkdownCodeBlock,
  Image: RoundedImage,
  img: MarkdownImage,
  a: CustomLink,
  code: Code,
  Table,
  Note,
  Code,
  DocTopics,
  DocSectionStats,
  figcaption: CodeCaption,
  Step,
  Steps,
  PackageManagerTabs,
  Kbd,
  Output,
  StickyNote,

  OSLayers,
  MemoryHierarchy,
  InstructionCycle,
  SyscallFlow,
  BootProcess,
  KernelStructures,
  ProcessStates,
  RequirementToDesign,
  ForkExecWait,
  ContextSwitch,
  TimeSliceTradeoff,
  DnsResolutionFlow,
  RequirementSorter,
  CapacityCalculator,
  ThreadsVsProcesses,
  ThreadPool,
  IpcModels,
  AuthRequestFlow,
  LoginSessionFlow,
  SchedulingMetrics,
  PreemptionDemo,
  CryptoFlow,
  HashDemo,
  AlgorithmCompare,
  AgingDemo,
  AttackFlow,
  RoundRobinSim,
  MlfqDemo,
  GanttChart,
  CfsSim,
  NiceShare,
  SchedulingPractice,
  NetworkFlow,
  Encapsulation,
  OsiStack,
  LayerExplorer,
  PacketJourney,
  RaceStepper,
  RaceSimulator,

  ThreatsQuiz,
  SecurityQuiz,
  SecurityControlsQuiz,
  SecurityPrinciplesQuiz,
  AuthenticationQuiz,
  CryptographyQuiz,
  NetworkingBasicsQuiz,
  OsiQuiz,
}

export function CustomMDX(props: MDXRemoteProps) {
  return (
    <MDXRemote
      {...props}
      options={{
        ...props.options,
        mdxOptions: {
          ...props.options?.mdxOptions,
          remarkPlugins: [
            ...(props.options?.mdxOptions?.remarkPlugins ?? []),
            remarkGfm,
            remarkCodeMeta,
          ],
        },
      }}
      components={{ ...components, ...(props.components || {}) }}
    />
  )
}
