"use client"

import { useState } from "react"
import { cases } from "@/lib/portfolio-data"
import { CaseCard } from "@/components/case-card"
import { TimelineList } from "@/components/timeline-list"

type Tab = "cases" | "trajetoria"

const tabs: { id: Tab; label: string }[] = [
  { id: "cases", label: "Cases" },
  { id: "trajetoria", label: "Trajetória" },
]

export function ContentPanel() {
  const [active, setActive] = useState<Tab>("cases")

  return (
    <section className="flex flex-col bg-background md:h-full">
      {/* Top navigation */}
      <nav className="flex shrink-0 items-stretch border-b border-border">
        {tabs.map((tab) => {
          const isActive = active === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              aria-current={isActive ? "page" : undefined}
              className={`px-7 py-5 font-display text-xs font-bold uppercase tracking-[0.3em] transition-colors md:px-9 ${
                isActive
                  ? "bg-espresso text-cream"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </nav>

      {/* Scrollable content */}
      <div className="px-6 py-8 md:min-h-0 md:flex-1 md:overflow-y-auto md:px-12 md:py-10">
        {active === "cases" ? (
          <div className="flex flex-col gap-6">
            {cases.map((study) => (
              <CaseCard key={study.id} study={study} />
            ))}
          </div>
        ) : (
          <TimelineList />
        )}
      </div>
    </section>
  )
}
