import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { savingsGoals } from "@/lib/mock-data"

export function SavingsGoalsOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Savings Goals</CardTitle>
        <CardDescription>Track your progress towards your financial goals.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {savingsGoals.slice(0, 3).map((goal) => {
            const progress = (goal.currentAmount / goal.targetAmount) * 100
            return (
              <div key={goal.id}>
                <div className="flex justify-between text-sm font-medium mb-1">
                  <span>{goal.name}</span>
                  <span className="text-muted-foreground">
                    ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()}
                  </span>
                </div>
                <Progress value={progress} aria-label={`${goal.name} progress`} />
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
