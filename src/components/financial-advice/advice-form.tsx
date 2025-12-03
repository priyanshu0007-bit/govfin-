"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Loader2, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { getFinancialAdviceAction } from "@/actions"
import { userProfile, recommendedSchemes } from "@/lib/mock-data"
import type { PersonalizedFinancialAdviceOutput } from "@/ai/flows/personalized-financial-advice-based-on-schemes"

const formSchema = z.object({
  userProfile: z.string().min(10, "User profile is required."),
  relevantSchemes: z.string().min(10, "Relevant schemes are required."),
})

const defaultUserProfile = `Age: ${userProfile.age}\nAnnual Income: ₹${userProfile.income.toLocaleString()}\nFamily Size: ${userProfile.familySize}\nLocation: ${userProfile.location}\nFinancial Goals: Save for children's education, build an emergency fund, and invest for retirement.`
const defaultRelevantSchemes = recommendedSchemes.map(s => `- ${s.name}: ${s.description}`).join('\n')

export function AdviceForm() {
  const [loading, setLoading] = useState(false)
  const [advice, setAdvice] = useState<PersonalizedFinancialAdviceOutput | null>(null)
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userProfile: defaultUserProfile,
      relevantSchemes: defaultRelevantSchemes,
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true)
    setAdvice(null)
    const result = await getFinancialAdviceAction(values)
    setLoading(false)

    if (result.success && result.data) {
      setAdvice(result.data)
      toast({
        title: "Success!",
        description: "Your personalized financial advice is ready.",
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
          <CardTitle>Get Personalized Financial Advice</CardTitle>
          <CardDescription>
            Our AI will analyze your profile and recommended schemes to provide tailored financial advice.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="userProfile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Profile</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your financial situation and goals..."
                        className="min-h-[120px] resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="relevantSchemes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Relevant Schemes</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="List the government schemes you are interested in..."
                        className="min-h-[120px] resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Advice
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {loading && (
        <div className="flex items-center justify-center py-10">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-4 text-muted-foreground">AI is crafting your financial plan...</p>
        </div>
      )}

      {advice && (
        <Card>
          <CardHeader className="flex flex-row items-center gap-2">
            <Sparkles className="h-6 w-6 text-accent" />
            <CardTitle>Your AI-Powered Financial Advice</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none text-foreground dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: advice.financialAdvice.replace(/\n/g, '<br />') }}
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
