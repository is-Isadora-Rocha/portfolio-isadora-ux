import type { Destaque } from "@/lib/portfolio-data"
import { DestaqueIcon } from "@/components/destaque-icon"

export function SummaryHighlightsCard({
  resumoProjeto,
  destaques,
}: {
  resumoProjeto: string[]
  destaques: Destaque[]
}) {
  return (
    <div className="grid grid-cols-1 gap-8 rounded-sm border border-border bg-card p-7 md:grid-cols-2 md:gap-12 md:p-9">
      <div>
        <h2 className="mb-5 font-display text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
          Resumo do projeto
        </h2>
        <ul className="flex flex-col gap-3">
          {resumoProjeto.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85">
              <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-foreground/40" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="md:border-l md:border-border md:pl-12">
        <h2 className="mb-5 font-display text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
          Destaques
        </h2>
        <ul className="flex flex-col gap-4">
          {destaques.map((d) => (
            <li key={d.value} className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-espresso text-cream">
                <DestaqueIcon name={d.icon} className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium leading-snug text-foreground">{d.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
