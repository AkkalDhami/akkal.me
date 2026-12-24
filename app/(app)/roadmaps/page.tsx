import Link from "next/link"
import { ArrowRightIcon } from "@phosphor-icons/react/ssr"
import { Route } from "next"

const roadmaps = [
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    description: "Security fundamentals to advanced topics",
  },
  {
    slug: "os",
    title: "Operating Systems",
    description: "How operating systems work",
  },
  {
    slug: "system-design",
    title: "System Design",
    description: "Design scalable systems",
  },
  {
    slug: "computer-networking",
    title: "Computer Networking",
    description: "Networking from basics to advanced",
  },
]

export default function RoadmapsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Roadmaps</h1>
        <p className="text-muted-foreground">
          Choose a roadmap to start learning.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {roadmaps.map((roadmap) => (
          <Link
            key={roadmap.slug}
            href={`/roadmaps/${roadmap.slug}` as Route}
            className="group rounded-xl border p-5 transition-colors hover:border-primary"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">{roadmap.title}</h2>
              <ArrowRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {roadmap.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}
