import { ProfilePanel } from "@/components/profile-panel"
import { ContentPanel } from "@/components/content-panel"

export default function Page() {
  return (
    <main className="w-full md:grid md:h-dvh md:grid-cols-[25%_75%] md:overflow-hidden">
      <div className="w-full md:h-full md:min-h-0">
        <div className="md:hidden">
          <ProfilePanel variant="mobile" />
        </div>
        <div className="hidden h-full md:block">
          <ProfilePanel variant="full" />
        </div>
      </div>
      <div className="w-full md:h-full md:min-h-0">
        <ContentPanel />
      </div>
    </main>
  )
}
