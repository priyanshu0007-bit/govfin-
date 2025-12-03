'use server';

/**
 * @fileOverview This file defines a Genkit flow to provide personalized financial advice based on relevant government schemes.
 *
 * - getPersonalizedFinancialAdvice - A function that generates personalized financial advice based on user profile and relevant schemes.
 * - PersonalizedFinancialAdviceInput - The input type for the getPersonalizedFinancialAdvice function.
 * - PersonalizedFinancialAdviceOutput - The return type for the getPersonalizedFinancialAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFinancialAdviceInputSchema = z.object({
  userProfile: z
    .string()
    .describe('A detailed description of the user profile, including income, expenses, savings, and financial goals.'),
  relevantSchemes: z
    .string()
    .describe('A list of relevant government welfare schemes the user is eligible for, including their benefits and requirements.'),
});
export type PersonalizedFinancialAdviceInput = z.infer<typeof PersonalizedFinancialAdviceInputSchema>;

const PersonalizedFinancialAdviceOutputSchema = z.object({
  financialAdvice: z
    .string()
    .describe(
      'Personalized financial advice on how to best utilize the identified government schemes to optimize spending and savings.'
    ),
});
export type PersonalizedFinancialAdviceOutput = z.infer<typeof PersonalizedFinancialAdviceOutputSchema>;

export async function getPersonalizedFinancialAdvice(
  input: PersonalizedFinancialAdviceInput
): Promise<PersonalizedFinancialAdviceOutput> {
  return personalizedFinancialAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedFinancialAdvicePrompt',
  input: {schema: PersonalizedFinancialAdviceInputSchema},
  output: {schema: PersonalizedFinancialAdviceOutputSchema},
  prompt: `You are an expert financial advisor specializing in government welfare schemes.

Based on the user's profile and the relevant government schemes they are eligible for, provide personalized financial advice on how to best utilize these schemes to optimize their spending and savings.

User Profile: {{{userProfile}}}
Relevant Schemes: {{{relevantSchemes}}}

Provide clear and actionable advice.
`,
});

const personalizedFinancialAdviceFlow = ai.defineFlow(
  {
    name: 'personalizedFinancialAdviceFlow',
    inputSchema: PersonalizedFinancialAdviceInputSchema,
    outputSchema: PersonalizedFinancialAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

