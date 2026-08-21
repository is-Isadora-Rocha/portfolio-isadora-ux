"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowUp } from "lucide-react"
import { caseSections, type CaseStudy } from "@/lib/portfolio-data"
import { CaseIndex } from "@/components/case-index"
import { CaseHero } from "@/components/case-hero"
import { SummaryHighlightsCard } from "@/components/summary-highlights-card"
import { OptionCard } from "@/components/option-card"
import { DecisionCard } from "@/components/decision-card"
import { MetricStat } from "@/components/metric-stat"
import { LearningsBlock } from "@/components/learnings-block"
import { NextCaseLink } from "@/components/next-case-link"
import { RichText } from "@/components/rich-text"

function SectionHeading({ index, label }: { index: number; label: string }) {
  return (
    <div className="mb-6 flex items-baseline gap-4">
      <span className="font-display text-sm font-bold tabular-nums text-muted-foreground">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-foreground md:text-3xl">
        {label}
      </h2>
    </div>
  )
}

export function CaseStudyView({ study, next }: { study: CaseStudy; next: CaseStudy }) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState(caseSections[0].id)
  const d = study.detail
  const hasHypothetical = d.metricas.some((m) => m.hipotetica)

  useEffect(() => {
    const root = scrollRef.current
    if (!root) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { root, rootMargin: "0px 0px -68% 0px", threshold: 0 },
    )
    caseSections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleNavigate = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
      setActiveId(id)
    }
  }

  const handleScrollTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <section className="flex h-full flex-col bg-background">
      {/* Header with back link */}
      <header className="flex shrink-0 items-center border-b border-border px-6 py-4 md:px-10">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Home
        </Link>
        <span className="ml-6 truncate text-xs uppercase tracking-[0.25em] text-muted-foreground/70">
          {study.category}
        </span>
      </header>

      {/* Scroll container */}
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
        <div className="px-6 py-8 md:px-10 md:py-10">
          {/* Mobile index */}
          <div className="mb-6">
            <CaseIndex activeId={activeId} onNavigate={handleNavigate} variant="mobile" />
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-[210px_1fr] md:gap-12">
            {/* Desktop sticky index */}
            <CaseIndex activeId={activeId} onNavigate={handleNavigate} variant="desktop" />

            {/* Content */}
            <div className="flex min-w-0 flex-col gap-14">
              <CaseHero kicker={d.heroKicker} headline={d.heroHeadline} widget={d.heroWidget} />

              <SummaryHighlightsCard resumoProjeto={d.resumoProjeto} destaques={d.destaques} />

              {/* 01. Contexto */}
              <section id="contexto" className="scroll-mt-6">
                <SectionHeading index={0} label="Contexto" />
                <div className="flex max-w-2xl flex-col gap-4 text-[15px] leading-relaxed text-foreground/85">
                  {d.contexto.map((p, i) => (
                    <p key={i}>
                      <RichText text={p} />
                    </p>
                  ))}
                </div>
              </section>

              {/* 02. Conflito */}
              <section id="conflito" className="scroll-mt-6">
                <SectionHeading index={1} label="Conflito" />
                <ul className="mb-6 flex max-w-2xl flex-col gap-3">
                  {d.conflito.sintomas.map((s) => (
                    <li key={s} className="flex items-start gap-3 text-[15px] leading-relaxed text-foreground/85">
                      <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-foreground/40" />
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="max-w-2xl rounded-sm border-l-2 border-mauve bg-card p-6">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                    Conflito central
                  </p>
                  <p className="font-display text-lg font-semibold leading-snug text-foreground text-pretty">
                    {d.conflito.central}
                  </p>
                </div>
              </section>

              {/* 03. Objetivo */}
              <section id="objetivo" className="scroll-mt-6">
                <SectionHeading index={2} label="Objetivo" />
                <p className="max-w-2xl font-display text-xl font-semibold leading-relaxed text-foreground text-pretty md:text-2xl">
                  {d.objetivo}
                </p>
              </section>

              {/* 04. Possibilidades de soluções */}
              <section id="possibilidades" className="scroll-mt-6">
                <SectionHeading index={3} label="Possibilidades de soluções" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {d.opcoes.map((option) => (
                    <OptionCard key={option.title} option={option} />
                  ))}
                </div>
              </section>

              {/* 05. Solução */}
              <section id="solucao" className="scroll-mt-6">
                <SectionHeading index={4} label="Solução" />
                <div className="relative mb-7 aspect-[16/9] w-full overflow-hidden rounded-sm border border-border">
                  <Image
                    src={study.image || "/placeholder.svg"}
                    alt={study.imageAlt}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="mb-6 max-w-2xl text-[15px] leading-relaxed text-foreground/85">
                  <RichText text={d.solucao.intro} />
                </p>
                <ul className="grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
                  {d.solucao.nucleos.map((n) => (
                    <li
                      key={n}
                      className="flex items-start gap-3 rounded-sm border border-border bg-card p-4 text-sm leading-relaxed text-foreground/85"
                    >
                      <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-foreground/40" />
                      {n}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 06. Processo */}
              <section id="processo" className="scroll-mt-6">
                <SectionHeading index={5} label="Processo" />
                <p className="mb-7 max-w-2xl text-[15px] leading-relaxed text-foreground/85">{d.processo.metodologia}</p>
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                  Decisões-chave
                </p>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {d.processo.decisoes.map((dec) => (
                    <DecisionCard key={dec.title} decision={dec} />
                  ))}
                </div>

                {d.processo.imagens && d.processo.imagens.length > 0 ? (
                  <div className="mt-10">
                    <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                      Evidências de pesquisa
                    </p>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {d.processo.imagens.map((img) => (
                        <figure key={img.src} className="flex flex-col gap-3">
                          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-border bg-card">
                            <Image
                              src={img.src || "/placeholder.svg"}
                              alt={img.alt}
                              fill
                              sizes="(min-width: 768px) 30vw, 100vw"
                              className="object-contain"
                            />
                          </div>
                          {img.caption ? (
                            <figcaption className="text-xs leading-relaxed text-muted-foreground">
                              {img.caption}
                            </figcaption>
                          ) : null}
                        </figure>
                      ))}
                    </div>
                  </div>
                ) : null}
              </section>

              {/* 07. Riscos */}
              <section id="riscos" className="scroll-mt-6">
                <SectionHeading index={6} label="Riscos" />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {d.riscos.map((r) => (
                    <div key={r.tipo} className="flex flex-col gap-2 rounded-sm border border-border bg-card p-6">
                      <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                        {r.tipo}
                      </span>
                      <p className="text-sm leading-relaxed text-foreground/85">{r.texto}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 08. Trade-offs */}
              <section id="tradeoffs" className="scroll-mt-6">
                <SectionHeading index={7} label="Trade-offs" />
                <ul className="flex max-w-2xl flex-col gap-4">
                  {d.tradeoffs.map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-3 border-b border-border pb-4 text-[15px] leading-relaxed text-foreground/85 last:border-0"
                    >
                      <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-mauve" />
                      {t}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 09. Métricas e Resultados */}
              <section id="metricas" className="scroll-mt-6">
                <SectionHeading index={8} label="Métricas e Resultados" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {d.metricas.map((m) => (
                    <MetricStat key={m.label} metric={m} />
                  ))}
                </div>
                {hasHypothetical ? (
                  <p className="mt-4 text-xs text-muted-foreground">* Métrica hipotética, projetada a partir do piloto.</p>
                ) : null}
              </section>

              {/* 10. Aprendizados */}
              <section id="aprendizados" className="scroll-mt-6">
                <SectionHeading index={9} label="Aprendizados" />
                <LearningsBlock proximoPasso={d.aprendizados.proximoPasso} principal={d.aprendizados.principal} />
              </section>

              {/* Voltar ao topo — só no mobile */}
              <button
                type="button"
                onClick={handleScrollTop}
                className="flex items-center justify-center gap-2 self-center rounded-sm border border-border px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground md:hidden"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
                Voltar ao topo
              </button>

              {/* Next case */}
              <NextCaseLink next={next} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
