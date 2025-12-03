import { AppHeader } from "@/components/app-header"
import { SchemeForm } from "@/components/scheme-discovery/scheme-form"

export default function SchemeDiscoveryPage() {
  return (
    <>
      <AppHeader title="Scheme Discovery" />
      <main className="flex-1 space-y-4 p-4 sm:px-6 sm:py-6 md:gap-8">
        <SchemeForm />
      </main>
    </>
  )
}
