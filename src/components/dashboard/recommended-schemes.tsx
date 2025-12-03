import { ArrowRight } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { recommendedSchemes } from "@/lib/mock-data"

export function RecommendedSchemes() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recommended Schemes</CardTitle>
        <CardDescription>Based on your profile, you may be eligible for these schemes.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendedSchemes.map((scheme) => (
            <div key={scheme.name} className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-medium">{scheme.name}</p>
                <p className="text-sm text-muted-foreground line-clamp-2">{scheme.description}</p>
                <Badge variant="outline">{scheme.category}</Badge>
              </div>
              <Button variant="ghost" size="icon" className="shrink-0">
                <ArrowRight className="h-4 w-4" />
                <span className="sr-only">View Scheme</span>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
