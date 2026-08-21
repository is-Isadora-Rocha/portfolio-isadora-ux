import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { ProfilePanel } from "@/components/profile-panel"
import { CaseStudyView } from "@/components/case-study-view"
import { cases, getCaseById, getNextCase } from "@/lib/portfolio-data"

export function generateStaticParams() {
  return cases.map((c) => ({ id: c.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const study = getCaseById(id)
  if (!study) return { title: "Case não encontrado" }
  return {
    title: `${study.title} — Isadora Rocha`,
    description: study.detail.heroHeadline,
  }
}

export default async function CasePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const study = getCaseById(id)
  if (!study) notFound()
  const next = getNextCase(id)

  return (
    <main className="grid h-dvh w-full grid-rows-[auto_1fr] overflow-hidden md:grid-cols-[84px_1fr] md:grid-rows-1">
      <div className="min-h-0 border-b border-cream/10 md:border-b-0 md:border-r">
        <ProfilePanel variant="compact" />
      </div>
      <div className="min-h-0">
        <CaseStudyView study={study} next={next} />
      </div>
    </main>
  )
}
