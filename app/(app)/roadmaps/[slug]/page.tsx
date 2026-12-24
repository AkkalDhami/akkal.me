import { CYBERSECURITY_DATA as modules } from "@/data/cybersecurity"
import { RoadmapCard } from "@/components/shared/roadmap-card"

export default function RoadmapPage({ params }: { params: { slug: string } }) {
  if (params.slug !== "cybersecurity") {
    return (
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-bold capitalize">
          {params.slug.replace(/-/g, " ")}
        </h1>
        <p className="text-muted-foreground">Coming soon.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Cybersecurity Roadmap</h1>
        <p className="text-muted-foreground">
          Security fundamentals to advanced topics.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {modules.map((module) => (
          <RoadmapCard key={module.slug} module={module} />
        ))}
      </div>
    </div>
  )
}
