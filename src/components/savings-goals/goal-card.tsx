import { format, formatDistanceToNow } from "date-fns"
import { Target } from "lucide-react"

import type { SavingsGoal } from "@/lib/types"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

type GoalCardProps = {
  goal: SavingsGoal
}

export function GoalCard({ goal }: GoalCardProps) {
  const progress = (goal.currentAmount / goal.targetAmount) * 100
  const deadlineDate = new Date(goal.deadline)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Target className="h-6 w-6" />
        </div>
        <CardTitle className="text-lg">{goal.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-2xl font-bold">₹{goal.currentAmount.toLocaleString()}</p>
        <p className="text-xs text-muted-foreground">
          saved of ₹{goal.targetAmount.toLocaleString()}
        </p>
        <Progress value={progress} aria-label={`${goal.name} progress`} />
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground">
          Deadline: {format(deadlineDate, "PPP")} ({formatDistanceToNow(deadlineDate, { addSuffix: true })})
        </p>
      </CardFooter>
    </Card>
  )
}
