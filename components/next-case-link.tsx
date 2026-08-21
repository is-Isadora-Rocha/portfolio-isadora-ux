import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import type { CaseStudy } from "@/lib/portfolio-data"

export function NextCaseLink({ next }: { next: CaseStudy }) {
  return (
    <Link
      href={`/cases/${next.id}`}
      className="group flex items-center gap-6 rounded-sm border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(43,34,28,0.45)] md:p-8"
      style={{ backgroundColor: next.cardBg }}
    >
      <div className="flex flex-1 flex-col gap-2">
        <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
          Próximo case
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
        <h3 className="max-w-md font-display text-xl font-extrabold uppercase leading-tight tracking-tight text-foreground text-balance md:text-2xl">
          {next.title}
        </h3>
        <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{next.category}</span>
      </div>
      <div className="relative hidden h-24 w-32 shrink-0 overflow-hidden rounded-sm sm:block">
        <Image src={next.image || "/placeholder.svg"} alt={next.imageAlt} fill sizes="128px" className="object-cover" />
      </div>
    </Link>
  )
}
