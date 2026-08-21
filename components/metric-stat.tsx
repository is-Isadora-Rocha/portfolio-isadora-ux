import type { CaseMetric } from "@/lib/portfolio-data"

export function MetricStat({ metric }: { metric: CaseMetric }) {
  return (
    <div className="flex min-w-0 flex-col gap-2 rounded-sm border border-border bg-card p-6">
      <span className="break-words font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
        {metric.value}
      </span>
      <span className="text-sm leading-snug text-foreground/70 text-pretty">
        {metric.label}
        {metric.hipotetica ? <sup className="ml-0.5 text-muted-foreground">*</sup> : null}
      </span>
    </div>
  )
}
