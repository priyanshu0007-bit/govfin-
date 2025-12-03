// This file is empty in the template. But it's a good practice to have it.
"use server"

import { recommendRelevantSchemes, type RelevantSchemesInput, type RelevantSchemesOutput } from "@/ai/flows/recommend-relevant-schemes"
import { getPersonalizedFinancialAdvice, type PersonalizedFinancialAdviceInput, type PersonalizedFinancialAdviceOutput } from "@/ai/flows/personalized-financial-advice-based-on-schemes"

export async function findSchemesAction(input: RelevantSchemesInput): Promise<{ success: boolean; data?: RelevantSchemesOutput['schemes']; error?: string }> {
  try {
    const result = await recommendRelevantSchemes(input)
    return { success: true, data: result.schemes }
  } catch (error) {
    console.error(error)
    return { success: false, error: "Failed to find schemes. Please try again." }
  }
}

export async function getFinancialAdviceAction(input: PersonalizedFinancialAdviceInput): Promise<{ success: boolean; data?: PersonalizedFinancialAdviceOutput; error?: string }> {
  try {
    const result = await getPersonalizedFinancialAdvice(input)
    return { success: true, data: result }
  } catch (error) {
    console.error(error)
    return { success: false, error: "Failed to generate advice. Please try again." }
  }
}
