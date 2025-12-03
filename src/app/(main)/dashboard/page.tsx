import { AppHeader } from "@/components/app-header"
import { FinancialSummaryChart } from "@/components/dashboard/financial-summary-chart"
import { RecommendedSchemes } from "@/components/dashboard/recommended-schemes"
import { SavingsGoalsOverview } from "@/components/dashboard/savings-goals-overview"
import { userProfile } from "@/lib/mock-data"

export default function DashboardPage() {
  return (
    <>
      <AppHeader title="Dashboard" />
      <main className="flex-1 space-y-4 p-4 sm:px-6 sm:py-6 md:gap-8">
        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Welcome back, {userProfile.name.split(" ")[0]}!</h1>
            <p className="text-muted-foreground">Here's a snapshot of your financial health and benefits.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="lg:col-span-2">
                <FinancialSummaryChart />
            </div>
            <div className="space-y-6">
                <RecommendedSchemes />
                <SavingsGoalsOverview />
            </div>
        </div>
      </main>
    </>
  )
}
