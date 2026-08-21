import { Search, Send } from "lucide-react"
import type { CaseDetail } from "@/lib/portfolio-data"

function HeroWidget({ variant }: { variant: NonNullable<CaseDetail["heroWidget"]> }) {
  if (variant === "amount") {
    return (
      <div className="flex items-center gap-3 rounded-sm border border-cream/25 bg-cream/10 px-4 py-3">
        <span className="text-sm font-medium text-cream/60">R$</span>
        <span className="flex-1 font-display text-lg font-bold tracking-tight text-cream">1.000,00</span>
        <span className="rounded-sm bg-cream px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-espresso">
          Investir
        </span>
      </div>
    )
  }
  if (variant === "search") {
    return (
      <div className="flex items-center gap-3 rounded-sm border border-cream/25 bg-cream/10 px-4 py-3">
        <Search className="h-4 w-4 text-cream/60" aria-hidden="true" />
        <span className="flex-1 text-sm text-cream/60">Buscar médico, especialidade ou horário…</span>
      </div>
    )
  }
  return (
    <div className="flex items-center gap-3 rounded-sm border border-cream/25 bg-cream/10 px-4 py-3">
      <span className="flex-1 text-sm text-cream/60">Pergunte ao copiloto sobre este cliente…</span>
      <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-cream text-espresso">
        <Send className="h-4 w-4" aria-hidden="true" />
      </span>
    </div>
  )
}

export function CaseHero({ kicker, headline, widget }: { kicker: string; headline: string; widget?: CaseDetail["heroWidget"] }) {
  return (
    <header className="rounded-sm bg-mauve px-7 py-10 text-cream md:px-12 md:py-14">
      <p className="mb-6 font-display text-[11px] font-bold uppercase tracking-[0.3em] text-cream/60">{kicker}</p>
      <h1 className="max-w-3xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-balance md:text-5xl">
        {headline}
      </h1>
      {widget ? <div className="mt-9 max-w-md">{<HeroWidget variant={widget} />}</div> : null}
    </header>
  )
}
