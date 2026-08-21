import type { CaseDecision } from "@/lib/portfolio-data"

export function DecisionCard({ decision }: { decision: CaseDecision }) {
  return (
    <article className="flex flex-col gap-4 rounded-sm border border-border bg-card p-6">
      <h4 className="font-display text-base font-bold uppercase tracking-tight text-foreground text-balance">
        {decision.title}
      </h4>
      <div className="flex flex-col gap-3">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">O quê</p>
          <p className="text-sm leading-relaxed text-foreground/85">{decision.oQue}</p>
        </div>
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">Por quê</p>
          <p className="text-sm leading-relaxed text-foreground/85">{decision.porque}</p>
        </div>
      </div>
    </article>
  )
}
