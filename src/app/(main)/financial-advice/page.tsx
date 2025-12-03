import { AppHeader } from "@/components/app-header"
import { AdviceForm } from "@/components/financial-advice/advice-form"

export default function FinancialAdvicePage() {
  return (
    <>
      <AppHeader title="Personalized Financial Advice" />
      <main className="flex-1 space-y-4 p-4 sm:px-6 sm:py-6 md:gap-8">
        <AdviceForm />
      </main>
    </>
  )
}
