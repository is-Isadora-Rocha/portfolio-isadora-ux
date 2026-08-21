import { Check, X } from "lucide-react"
import type { CaseOption } from "@/lib/portfolio-data"

export function OptionCard({ option }: { option: CaseOption }) {
  const chosen = option.status === "escolhida"
  return (
    <article
      className={`flex flex-col gap-4 rounded-sm border p-6 ${
        chosen ? "border-espresso bg-espresso text-cream" : "border-border bg-card text-foreground"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-base font-bold uppercase tracking-tight text-balance">{option.title}</h3>
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
            chosen ? "bg-cream text-espresso" : "bg-muted text-muted-foreground"
          }`}
          aria-hidden="true"
        >
          {chosen ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
        </span>
      </div>

      <p className={`text-sm leading-relaxed ${chosen ? "text-cream/85" : "text-foreground/80"}`}>
        {option.description}
      </p>

      <p
        className={`mt-auto border-t pt-3 text-xs leading-relaxed ${
          chosen ? "border-cream/20 text-cream/75" : "border-border text-muted-foreground"
        }`}
      >
        <span className="font-semibold uppercase tracking-widest">{chosen ? "Escolhida" : "Descartada"}</span>
        {" — "}
        {option.note.replace(/^(Escolhida|Descartada):?\s*/i, "")}
      </p>
    </article>
  )
}
