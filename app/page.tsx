import { ProfilePanel } from "@/components/profile-panel"
import { ContentPanel } from "@/components/content-panel"

export default function Page() {
  return (
    <main className="grid h-dvh w-full grid-rows-[38vh_1fr] overflow-hidden md:grid-cols-[25%_75%] md:grid-rows-1">
      <div className="min-h-0">
        <ProfilePanel />
      </div>
      <div className="min-h-0">
        <ContentPanel />
      </div>
    </main>
  )
}
