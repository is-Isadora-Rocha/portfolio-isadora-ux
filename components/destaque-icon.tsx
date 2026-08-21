import {
  Target,
  Gauge,
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  Sparkles,
  Route,
  CheckCircle2,
  HandCoins,
  BarChart3,
  type LucideIcon,
} from "lucide-react"

const icons: Record<string, LucideIcon> = {
  target: Target,
  gauge: Gauge,
  "trending-up": TrendingUp,
  "trending-down": TrendingDown,
  users: Users,
  clock: Clock,
  sparkles: Sparkles,
  route: Route,
  "check-circle-2": CheckCircle2,
  "hand-coins": HandCoins,
  "bar-chart-3": BarChart3,
}

export function DestaqueIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Sparkles
  return <Icon className={className} aria-hidden="true" />
}
