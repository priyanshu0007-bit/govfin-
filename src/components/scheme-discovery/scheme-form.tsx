"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { findSchemesAction } from "@/actions"
import type { RelevantSchemesOutput } from "@/ai/flows/recommend-relevant-schemes"
import { Badge } from "../ui/badge"

const formSchema = z.object({
  age: z.coerce.number().min(1, "Age is required."),
  income: z.coerce.number().min(0, "Income is required."),
  familySize: z.coerce.number().min(1, "Family size is required."),
  location: z.string().min(2, "Location is required."),
})

export function SchemeForm() {
  const [loading, setLoading] = useState(false)
  const [schemes, setSchemes] = useState<RelevantSchemesOutput["schemes"]>([])
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: 35,
      income: 60000,
      familySize: 4,
      location: "Mumbai, Maharashtra",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true)
    setSchemes([])
    const result = await findSchemesAction(values)
    setLoading(false)

    if (result.success && result.data) {
      setSchemes(result.data)
      toast({
        title: "Success!",
        description: `Found ${result.data.length} relevant schemes.`,
      })
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error || "An unknown error occurred.",
      })
    }
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Discover Your Benefits</CardTitle>
          <CardDescription>
            Fill in your details below, and our AI will find government schemes you might be eligible for.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Enter your age" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="income"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Annual Income (₹)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Enter your annual income" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="familySize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Family Size</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Enter your family size" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Mumbai, Maharashtra" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Find Schemes
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {loading && (
        <div className="flex items-center justify-center py-10">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-4 text-muted-foreground">AI is finding the best schemes for you...</p>
        </div>
      )}

      {schemes.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Recommended Schemes</h2>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {schemes.map((scheme, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{scheme.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{scheme.description}</p>
                  <div>
                    <h4 className="font-semibold mb-1">Eligibility</h4>
                    <p className="text-sm">{scheme.eligibilityCriteria}</p>
                  </div>
                  <Button className="w-full">Apply Now</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
