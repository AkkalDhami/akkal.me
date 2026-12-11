import fs from "fs"
import path from "path"
import { MODULE_SECTIONS } from "./constants"

export type DocMetadata = {
  title: string
  description: string
  publishedAt?: string
}

export type DocSectionType = (typeof MODULE_SECTIONS)[number]

export type DocEntry = {
  metadata: DocMetadata
  slug: string
  section: DocSectionType
  isIndex: boolean
  legacySlug?: string
  content: string
}

type ParsedDocument = {
  metadata: DocMetadata
  content: string
}

const frontmatterRegex = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/

function parseFrontmatter(
  fileContent: string,
  filePath: string
): ParsedDocument | null {
  if (!fileContent.trim()) {
    return null
  }

  const match = frontmatterRegex.exec(fileContent)
  if (!match) {
    throw new Error(`Missing frontmatter in MDX file: ${filePath}`)
  }

  const metadata: Partial<DocMetadata> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const field = /^([\w-]+):\s*(.*)$/.exec(line)
    if (!field) {
      if (line.trim()) {
        throw new Error(`Invalid frontmatter line in ${filePath}: ${line}`)
      }
      continue
    }

    const key = field[1] as keyof DocMetadata
    const value = field[2].trim().replace(/^(['"])(.*)\1$/, "$2")
    if (["title", "description", "publishedAt"].includes(key)) {
      metadata[key] = value
    }
  }

  const { title, description, publishedAt } = metadata
  if (!title || !description) {
    throw new Error(
      `Frontmatter in ${filePath} must include title and description.`
    )
  }

  return {
    metadata: {
      title,
      description,
      ...(publishedAt ? { publishedAt } : {}),
    },
    content: fileContent.slice(match[0].length).trim(),
  }
}

function getDocumentFiles(dir: string): string[] {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const filePath = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        return getDocumentFiles(filePath)
      }

      const extension = path.extname(entry.name).toLowerCase()
      return entry.isFile() && [".md", ".mdx"].includes(extension)
        ? [filePath]
        : []
    })
}

function readDocumentFile(filePath: string): ParsedDocument | null {
  const rawContent = fs.readFileSync(filePath, "utf-8")
  return parseFrontmatter(rawContent, filePath)
}

export function getDocs(): DocEntry[] {
  const docsDirectory = path.join(process.cwd(), "docs")
  const files = getDocumentFiles(docsDirectory)
  const docs = files.flatMap((filePath) => {
    const parsed = readDocumentFile(filePath)
    if (!parsed) {
      return []
    }

    const relativeParts = path.relative(docsDirectory, filePath).split(path.sep)
    const fileName = path.basename(filePath, path.extname(filePath))
    const isIndex = fileName.toLowerCase() === "index"
    const routeParts = relativeParts.slice(0, -1)
    if (!isIndex) {
      routeParts.push(fileName)
    }

    const section = (routeParts[0] ?? "docs") as DocSectionType
    const slug = routeParts.join("/")
    const legacySlug =
      section === "writing" && !isIndex && routeParts.length === 2
        ? fileName
        : undefined

    return [
      {
        ...parsed,
        slug,
        section,
        isIndex,
        ...(legacySlug ? { legacySlug } : {}),
      },
    ]
  })

  const routes = new Set<string>()
  for (const doc of docs) {
    if (routes.has(doc.slug)) {
      throw new Error(
        `Multiple documentation files resolve to /docs/${doc.slug}.`
      )
    }
    routes.add(doc.slug)
  }

  return docs.sort((a, b) => a.slug.localeCompare(b.slug))
}

export function getDocsBySection(section: DocSectionType): DocEntry[] {
  return getDocs().filter((doc) => doc.section === section && !doc.isIndex)
}

export function getDocBySlug(slug: string[]): DocEntry | undefined {
  const route = slug.join("/")
  return getDocs().find((doc) => doc.slug === route || doc.legacySlug === route)
}

export function formatDate(date: string, includeRelative = false): string {
  const targetDate = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T00:00:00.000Z` : date
  )
  if (Number.isNaN(targetDate.getTime())) {
    throw new RangeError(`Invalid date: ${date}`)
  }

  const fullDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(targetDate)

  if (!includeRelative) {
    return fullDate
  }

  const startOfUtcDay = (value: Date) =>
    Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate())
  const daysFromToday = Math.round(
    (startOfUtcDay(targetDate) - startOfUtcDay(new Date())) / 86_400_000
  )
  const absDays = Math.abs(daysFromToday)
  const unit = absDays >= 365 ? "year" : absDays >= 30 ? "month" : "day"
  const amount =
    unit === "year"
      ? Math.round(daysFromToday / 365)
      : unit === "month"
        ? Math.round(daysFromToday / 30)
        : daysFromToday
  const relativeDate = new Intl.RelativeTimeFormat("en-US", {
    numeric: "auto",
  }).format(amount, unit)

  return `${fullDate} (${relativeDate})`
}
