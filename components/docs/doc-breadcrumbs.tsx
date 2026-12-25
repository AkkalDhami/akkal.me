import Link from "next/link"
import type { Route } from "next"
import type { DocEntry } from "@/lib/docs"

type BreadcrumbItem = {
  label: string
  href?: Route
}

function getDocHref(slug: string): Route {
  return `/docs/${slug.split("/").map(encodeURIComponent).join("/")}` as Route
}

function formatSegment(segment: string) {
  if (/^module-/i.test(segment)) {
    return segment.replace(/^module-/i, "Module-")
  }

  return segment
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

export function DocBreadcrumbs({ doc }: { doc: DocEntry }) {
  const segments = doc.slug.split("/")

  const items: BreadcrumbItem[] = segments.map((segment, index) => {
    const isCurrentPage = index === segments.length - 1

    return {
      label: formatSegment(segment),
      ...(!isCurrentPage
        ? { href: getDocHref(segments.slice(0, index + 1).join("/")) }
        : {}),
    }
  })

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
        {items.map((item, index) => {
          const isCurrentPage = index === items.length - 1
          return (
            <li
              key={`${item.label}-${index}`}
              className="inline-flex items-center gap-2"
            >
              {index > 0 && <span aria-hidden="true">/</span>}
              {item.href && !isCurrentPage ? (
                <Link
                  href={item.href}
                  className="underline-offset-4 hover:text-foreground hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                items.length > 1 && (
                  <span
                    aria-current={isCurrentPage ? "page" : undefined}
                    className={isCurrentPage ? "text-foreground" : undefined}
                  >
                    {item.label}
                  </span>
                )
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
