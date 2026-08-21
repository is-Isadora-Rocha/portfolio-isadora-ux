import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { CaseStudy } from "@/lib/portfolio-data"

export function CaseCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/cases/${study.id}`}
      aria-label={`Ver case: ${study.title}`}
      className="group relative flex cursor-pointer overflow-hidden rounded-sm border border-border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(43,34,28,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      style={{ backgroundColor: study.cardBg }}
    >
      <div className="flex flex-1 flex-col gap-6 p-7 md:p-9">
        <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
          {study.category}
        </span>

        <h3 className="max-w-md font-display text-2xl font-extrabold uppercase leading-[1.05] tracking-tight text-foreground text-balance md:text-3xl">
          {study.title}
        </h3>

        <ul className="mt-auto flex flex-col gap-3">
          {study.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/80">
              <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-foreground/40" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>

      {/* Preview image aligned right */}
      <div className="relative hidden w-2/5 shrink-0 overflow-hidden md:block">
        <Image
          src={study.image || "/placeholder.svg"}
          alt={study.imageAlt}
          fill
          sizes="30vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Faixa vertical "VER CASE" — decorativa; o clique vem do card pai */}
      <div
        aria-hidden="true"
        className="relative flex w-10 shrink-0 items-center justify-center border-l border-border bg-espresso text-cream transition-colors group-hover:bg-foreground"
      >
        <span
          className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em]"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Ver case
          <ArrowUpRight className="h-3 w-3 rotate-90" />
        </span>
      </div>
    </Link>
  )
}
