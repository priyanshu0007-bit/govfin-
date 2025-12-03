import { AppHeader } from "@/components/app-header"
import { IncomeExpenseChart } from "@/components/analytics/income-expense-chart"
import { SpendingByCategoryChart } from "@/components/analytics/spending-by-category-chart"

export default function AnalyticsPage() {
  return (
    <>
      <AppHeader title="Financial Analytics" />
      <main className="flex-1 space-y-4 p-4 sm:px-6 sm:py-6 md:gap-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-3">
                <IncomeExpenseChart />
            </div>
            <div className="lg:col-span-2">
                <SpendingByCategoryChart />
            </div>
        </div>
      </main>
    </>
  )
}
