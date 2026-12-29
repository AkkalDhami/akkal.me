type GanttChartProps = {
  data: string
}

const colors = [
  "bg-blue-600",
  "bg-emerald-600",
  "bg-orange-600",
  "bg-violet-600",
  "bg-pink-600",
  "bg-rose-600",
  "bg-indigo-600",
  "bg-cyan-600",
]

export function GanttChart({ data }: GanttChartProps) {
  const segments = data.split(",").map((item, index) => {
    const [name, values] = item.trim().split(":")
    const [interval, arrival] = values.split("@")
    const [start, end] = interval.split("-").map(Number)
    const at = Number(arrival)

    const bt = end - start
    const ct = end
    const tat = ct - at
    const wt = tat - bt
    const rt = start - at

    return {
      name,
      start,
      end,
      at,
      bt,
      ct,
      tat,
      wt,
      rt,
      color: colors[index % colors.length],
    }
  })

  const total = Math.max(...segments.map((s) => s.end))

  const average = (key: "tat" | "wt" | "rt") =>
    (segments.reduce((sum, s) => sum + s[key], 0) / segments.length).toFixed(2)

  return (
    <div className="my-6 space-y-2 rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">Gantt Chart</span>
        <span className="text-xs text-muted-foreground">CPU Scheduling</span>
      </div>

      {/* Gantt Chart */}
      <div className="flex h-16 overflow-hidden rounded-lg">
        {segments.map((segment, i) => (
          <div
            key={segment.name + i}
            style={{
              width: `${(segment.bt / total) * 100}%`,
            }}
            className={`${segment.color} flex min-w-0 items-center justify-center border-r border-white/20 last:border-0`}
          >
            <span className="font-medium text-white">{segment.name}</span>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative h-5 text-sm text-muted-primary">
        <span className="absolute left-0">0</span>

        {segments.map((segment, index) => (
          <span
            key={segment.name + index}
            style={{
              left: `${(segment.end / total) * 100}%`,
            }}
            className={`absolute -translate-x-1/2 ${
              index === segments.length - 1 ? "-translate-x-full" : ""
            }`}
          >
            {segment.end}
          </span>
        ))}
      </div>

      {/* Calculation Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-125 text-sm">
          <thead>
            <tr className="border-y bg-muted/50 text-muted-foreground">
              {["Process", "AT", "BT", "CT", "TAT", "WT", "RT"].map(
                (heading, i) => (
                  <th
                    key={heading + i}
                    className="px-3 py-2.5 text-center font-medium"
                  >
                    {heading}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
            {segments.map((s, index) => (
              <tr key={s.name + index} className="border-b last:border-0">
                <td className="px-3 py-2.5 font-medium">{s.name}</td>
                {[s.at, s.bt, s.ct, s.tat, s.wt, s.rt].map((value, index) => (
                  <td
                    key={index}
                    className="px-3 py-2.5 text-center tabular-nums"
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Averages */}
      <div className="not-typeset grid grid-cols-3 gap-2">
        {[
          { label: "Avg. TAT", value: average("tat") },
          { label: "Avg. WT", value: average("wt") },
          { label: "Avg. RT", value: average("rt") },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border bg-muted/30 p-3 text-center"
          >
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <p className="mt-1 text-lg font-semibold tabular-nums">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
