"use client"

import { Pie, PieChart } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartConfig
} from "@/components/ui/chart"
import { transactions } from "@/lib/mock-data"

const expenseTransactions = transactions.filter(t => t.category !== 'Income');
const spendingByCategory = expenseTransactions.reduce((acc, t) => {
    if (!acc[t.category]) {
        acc[t.category] = 0;
    }
    acc[t.category] += Math.abs(t.amount);
    return acc;
}, {} as Record<string, number>);

const chartData = Object.entries(spendingByCategory).map(([category, amount]) => ({
    category,
    amount,
    fill: `var(--color-${category.toLowerCase()})`
}));

const chartConfig = {
  amount: {
    label: "Amount",
  },
  housing: { label: "Housing", color: "hsl(var(--chart-1))" },
  food: { label: "Food", color: "hsl(var(--chart-2))" },
  transport: { label: "Transport", color: "hsl(var(--chart-3))" },
  entertainment: { label: "Entertainment", color: "hsl(var(--chart-4))" },
  utilities: { label: "Utilities", color: "hsl(var(--chart-5))" },
} satisfies ChartConfig

export function SpendingByCategoryChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
        <CardDescription>Breakdown of your expenses for July 2024.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="amount"
              nameKey="category"
              innerRadius={60}
              strokeWidth={5}
            />
            <ChartLegend
              content={<ChartLegendContent nameKey="category" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
