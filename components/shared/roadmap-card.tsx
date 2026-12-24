import Link from "next/link"
// import { LockSimpleIcon } from "@phosphor-icons/react"
import { IModule } from "@/data/cybersecurity"
import { Route } from "next"

export function RoadmapCard({ module }: { module: IModule }) {
  const Icon = module.icon
  const name = module.title.replace(/^Module \d+ - /, "")
  const total = module.topics.length
  const free = module.locked
    ? 0
    : module.topics.filter((topic) => !topic.locked).length

  const status = module.locked
    ? "Locked"
    : free === total
      ? "All free"
      : `${free} of ${total} free`

  const card = (
    <article
      className={`flex h-full flex-col gap-4 rounded-xl border p-5 ${
        module.locked
          ? "border-dashed bg-muted/40"
          : "bg-card group-hover:border-primary"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <Icon
          aria-hidden
          size={32}
          weight="duotone"
          className={module.locked ? "text-muted-foreground" : "text-primary"}
        />
        <span className="text-sm text-muted-foreground">{module.timeline}</span>
      </div>

      <div>
        <h3 className="text-lg leading-snug font-semibold text-balance">
          <span className="mr-2 text-muted-foreground tabular-nums">
            {String(module.order).padStart(2, "0")}
          </span>
          {name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {module.description}
        </p>
      </div>

      <div className="mt-auto space-y-2">
        <div aria-hidden className="flex gap-1">
          {module.topics.map((topic) => (
            <span
              key={topic.slug}
              className={`h-1.5 flex-1 rounded-full ${
                module.locked || topic.locked ? "bg-border" : "bg-primary"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between text-sm">
          <span>{total} topics</span>
          <span className="flex items-center gap-1 text-muted-foreground">
            {/* {module.locked && <LockSimpleIcon aria-hidden size={14} />} */}
            {status}
          </span>
        </div>
      </div>
    </article>
  )

  if (module.locked) return card

  return (
    <Link
      href={module.docs as Route}
      className="group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {card}
    </Link>
  )
}
