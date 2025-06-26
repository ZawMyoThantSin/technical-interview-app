import { AppHeader } from "@/components/app-header"
import { ProgressStats } from "@/components/progress-stats"

export default function DashboardPage() {
  return (
    <main className="container mx-auto max-w-4xl px-4 md:px-8 lg:px-12">
      <AppHeader />
      <ProgressStats />
    </main>
  )
}
