import { PlusCircle } from "lucide-react"

import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { AddGoalDialog } from "@/components/savings-goals/add-goal-dialog"
import { GoalCard } from "@/components/savings-goals/goal-card"
import { savingsGoals } from "@/lib/mock-data"

export default function SavingsGoalsPage() {
  return (
    <>
      <AppHeader title="Savings Goals" />
      <main className="flex-1 space-y-4 p-4 sm:px-6 sm:py-6 md:gap-8">
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground">
            Manage your financial targets and track your progress.
          </p>
          <AddGoalDialog>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add New Goal
            </Button>
          </AddGoalDialog>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {savingsGoals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      </main>
    </>
  )
}
