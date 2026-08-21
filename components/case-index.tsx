"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { caseSections } from "@/lib/portfolio-data"

type Props = {
  activeId: string
  onNavigate: (id: string) => void
  variant?: "desktop" | "mobile"
}

function num(index: number) {
  return String(index + 1).padStart(2, "0")
}

export function CaseIndex({ activeId, onNavigate, variant = "desktop" }: Props) {
  const [open, setOpen] = useState(false)

  if (variant === "mobile") {
    const activeIndex = caseSections.findIndex((s) => s.id === activeId)
    const activeLabel = activeIndex >= 0 ? caseSections[activeIndex].label : caseSections[0].label
    return (
      <div className="md:hidden">
        <div className="overflow-hidden rounded-sm border border-border bg-card">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
          >
            <span className="flex items-center gap-3">
              <span className="font-display text-xs font-bold tabular-nums text-muted-foreground">
                {num(Math.max(activeIndex, 0))}
              </span>
              <span className="font-display text-sm font-bold uppercase tracking-wide text-foreground">
                {activeLabel}
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
          {open ? (
            <ol className="border-t border-border">
              {caseSections.map((s, i) => {
                const active = s.id === activeId
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate(s.id)
                        setOpen(false)
                      }}
                      className={`flex w-full items-center gap-3 px-5 py-2.5 text-left text-sm transition-colors ${
                        active ? "bg-espresso text-cream" : "text-foreground/75 hover:bg-muted"
                      }`}
                    >
                      <span className="text-xs font-medium tabular-nums opacity-60">{num(i)}</span>
                      {s.label}
                    </button>
                  </li>
                )
              })}
            </ol>
          ) : null}
        </div>
      </div>
    )
  }

  return (
    <nav className="hidden md:block" aria-label="Índice do case">
      <div className="sticky top-8 rounded-sm border border-border bg-card/70 p-5">
        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">Índice</p>
        <ol className="flex flex-col gap-0.5">
          {caseSections.map((s, i) => {
            const active = s.id === activeId
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(s.id)}
                  aria-current={active ? "true" : undefined}
                  className={`flex w-full items-start gap-3 rounded-sm px-3 py-2 text-left text-sm leading-snug transition-colors ${
                    active
                      ? "bg-espresso font-medium text-cream"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <span className={`text-[11px] tabular-nums ${active ? "text-cream/70" : "text-muted-foreground/70"}`}>
                    {num(i)}
                  </span>
                  <span className="text-pretty">{s.label}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
