import Image from "next/image"
import { Globe, Mail, AtSign } from "lucide-react"

function ContactIcons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-cream/70 ${className}`}>
      <a href="https://www.linkedin.com/in/isadorarochaux/" aria-label="LinkedIn" className="transition-colors hover:text-cream">
        <AtSign className="h-4 w-4" />
      </a>
      <a href="mailto:isadorarochaux@gmail.com" aria-label="Email" className="transition-colors hover:text-cream">
        <Mail className="h-4 w-4" />
      </a>
    </div>
  )
}

export function ProfilePanel({ variant = "full" }: { variant?: "full" | "compact" | "mobile" }) {
  if (variant === "mobile") {
    return (
      <div className="w-full">
        {/* Barra com nome, gruda no topo enquanto rola */}
        <div className="sticky top-0 z-30 flex items-center justify-between bg-espresso px-5 py-3 text-cream">
          <h1 className="font-display text-lg font-extrabold uppercase tracking-[0.15em]">
            Isadora Rocha
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-[9px] uppercase tracking-[0.25em] text-cream/50">v1.0</span>
            <ContactIcons />
          </div>
        </div>

        {/* Foto grande com bio sobreposta, igual à versão desktop */}
        <div className="relative h-[60vh] w-full">
          <Image
            src="/profile.png"
            alt="Retrato editorial de Isadora Rocha"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-espresso/10 mix-blend-multiply" />
          <div className="absolute inset-x-0 bottom-0 bg-espresso/75 px-5 py-5 backdrop-blur-sm">
            <p className="text-sm leading-relaxed text-cream/85">
              Product Designer B2B baseado em{" "}
              <span className="bg-cream/90 px-1 font-medium text-espresso">Fortaleza</span>. Uno background técnico e{" "}
              <span className="bg-cream/90 px-1 font-medium text-espresso">pesquisa</span> para resolver problemas com{" "}
              <span className="bg-cream/90 px-1 font-medium text-espresso">soluções simples</span> e alinhadas ao dia a dia de quem usa.
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (variant === "compact") {
    return (
      <aside className="relative flex h-full w-full bg-espresso text-cream">
        {/* Desktop: narrow vertical rail with name/label + icons */}
        <div className="hidden h-full w-full flex-col items-center justify-between py-7 md:flex">
          <span
            className="font-display text-[11px] font-bold uppercase tracking-[0.35em] text-cream/70"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            UX · Product Designer
          </span>
          <h1
            className="font-display text-2xl font-extrabold uppercase tracking-[0.15em] text-cream"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Isadora Rocha
          </h1>
          <div className="flex flex-col items-center gap-4">
            <ContactIcons className="flex-col" />
            <span className="text-[9px] uppercase tracking-[0.25em] text-cream/50">v1.0</span>
          </div>
        </div>

        {/* Mobile: compact horizontal bar */}
        <div className="flex w-full items-center justify-between px-5 py-3 md:hidden">
          <div className="flex flex-col">
            <h1 className="font-display text-lg font-extrabold uppercase tracking-[0.15em] text-cream">
              Isadora Rocha
            </h1>
            <span className="font-display text-[10px] font-bold uppercase tracking-[0.3em] text-cream/70">
              UX · Product Designer
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[9px] uppercase tracking-[0.25em] text-cream/50">v1.0</span>
            <ContactIcons />
          </div>
        </div>
      </aside>
    )
  }

  return (
    <aside className="relative flex h-full w-full flex-col overflow-hidden bg-espresso text-cream">
      {/* Vertical name rail on the extreme left edge */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-20 flex w-10 flex-col items-center justify-between py-6">
        <span
          className="font-display text-xs font-bold uppercase tracking-[0.35em] text-cream/70"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          UX · Product Designer
        </span>
        <h1
          className="font-display text-2xl font-extrabold uppercase tracking-[0.15em] text-cream"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Isadora Rocha
        </h1>
      </div>

      {/* Photo */}
      <div className="relative ml-10 flex-1">
        <Image
          src="/profile.png"
          alt="Retrato editorial de Isadora Rocha"
          fill
          priority
          sizes="25vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-espresso/10 mix-blend-multiply" />

        {/* Bio pinned to bottom over photo */}
        <div className="absolute inset-x-0 bottom-0 bg-espresso/75 px-5 py-5 backdrop-blur-sm">
          <p className="text-sm leading-relaxed text-cream/85">
            Product Designer B2B baseado em{" "}
            <span className="bg-cream/90 px-1 font-medium text-espresso">Fortaleza</span>. Uno background técnico e{" "}
            <span className="bg-cream/90 px-1 font-medium text-espresso">pesquisa</span> para resolver problemas com{" "}
            <span className="bg-cream/90 px-1 font-medium text-espresso">soluções simples</span> e alinhadas ao dia a dia de quem usa.{" "}
          </p>
        </div>
      </div>

      {/* Footer icons */}
      <div className="ml-10 flex items-center gap-5 border-t border-cream/15 px-5 py-4">
        <span className="text-[10px] uppercase tracking-[0.25em] text-cream/50">v1.0</span>
        <ContactIcons className="ml-auto" />
      </div>
    </aside>
  )
}
