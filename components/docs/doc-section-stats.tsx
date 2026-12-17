import { BookOpenIcon, SquaresFourIcon } from "@phosphor-icons/react/ssr"
import Stat from "./stat"
import { getDocs, type DocSectionType } from "@/lib/docs"

export function DocSectionStats({
  type,
  path,
}: {
  type: DocSectionType
  path?: string
}) {
  const relativePath = path?.split("/").filter(Boolean).join("/")
  const scope = relativePath ? `${type}/${relativePath}` : type
  const docs = getDocs().filter(
    (doc) =>
      doc.section === type &&
      doc.slug !== scope &&
      doc.slug.startsWith(`${scope}/`)
  )

  const isLeaf = (doc: { slug: string }) =>
    !docs.some((d) => d.slug.startsWith(`${doc.slug}/`))

  const chapterDocs = docs.filter((doc) => !doc.isIndex && isLeaf(doc))
  const chapters = chapterDocs.length

  const modules = relativePath
    ? 1
    : new Set(
        chapterDocs.map((doc) => doc.slug.split("/").slice(0, -1).join("/"))
      ).size

  return (
    <div className="not-typeset space-y-2">
      <Stat icon={SquaresFourIcon} label="Total Modules" value={modules} />
      <Stat icon={BookOpenIcon} label="Total Chapters" value={chapters} />
    </div>
  )
}
