import { Lightbulb, ArrowRight } from "lucide-react"

export function LearningsBlock({ proximoPasso, principal }: { proximoPasso: string; principal: string }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-3 rounded-sm border border-border bg-card p-7">
        <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          Próximo passo
        </span>
        <p className="text-sm leading-relaxed text-foreground/85">{proximoPasso}</p>
      </div>

      <div className="flex flex-col gap-3 rounded-sm bg-espresso p-7 text-cream">
        <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-cream/60">
          <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
          Principal aprendizado
        </span>
        <p className="text-base leading-relaxed text-cream/90 text-pretty">{principal}</p>
      </div>
    </div>
  )
}
