import { timeline } from "@/lib/portfolio-data"

export function TimelineList() {
  return (
    <div className="flex flex-col">
      {timeline.map((item) => (
        <div
          key={item.period}
          className="grid grid-cols-1 gap-2 border-b border-border py-7 md:grid-cols-[160px_1fr] md:gap-8"
        >
          <span className="pt-1 text-[11px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
            {item.period}
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="font-display text-xl font-bold uppercase tracking-tight text-foreground">
              {item.role}
            </h3>
            <span className="text-sm text-foreground/70">{item.company}</span>
            <p className="max-w-xl text-sm leading-relaxed text-foreground/80">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
