'use server';

/**
 * @fileOverview Recommends relevant government welfare schemes based on user information.
 *
 * - recommendRelevantSchemes - A function that recommends relevant schemes.
 * - RelevantSchemesInput - The input type for the recommendRelevantSchemes function.
 * - RelevantSchemesOutput - The return type for the recommendRelevantSchemes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RelevantSchemesInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  income: z.number().describe('The annual income of the user.'),
  familySize: z.number().describe('The number of family members.'),
  location: z.string().describe('The location of the user.'),
});
export type RelevantSchemesInput = z.infer<typeof RelevantSchemesInputSchema>;

const RelevantSchemesOutputSchema = z.object({
  schemes: z.array(
    z.object({
      name: z.string().describe('The name of the scheme.'),
      description: z.string().describe('A brief description of the scheme.'),
      eligibilityCriteria: z.string().describe('The eligibility criteria for the scheme.'),
    })
  ).describe('A list of relevant government welfare schemes.'),
});
export type RelevantSchemesOutput = z.infer<typeof RelevantSchemesOutputSchema>;

export async function recommendRelevantSchemes(input: RelevantSchemesInput): Promise<RelevantSchemesOutput> {
  return recommendRelevantSchemesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendRelevantSchemesPrompt',
  input: {schema: RelevantSchemesInputSchema},
  output: {schema: RelevantSchemesOutputSchema},
  prompt: `You are an AI assistant that recommends relevant government welfare schemes to users based on their personal information.

  Given the following information about a user, recommend a list of relevant government welfare schemes that they are likely eligible for. The response should be formatted as a valid JSON array. Each element of the array should contain these fields: name, description, eligibilityCriteria.

  Age: {{{age}}}
  Income: {{{income}}}
  Family Size: {{{familySize}}}
  Location: {{{location}}}

  Consider schemes related to healthcare, education, housing, employment, and financial assistance.
  Make sure the response is easily parseable by JSON.parse.
  `,
});

const recommendRelevantSchemesFlow = ai.defineFlow(
  {
    name: 'recommendRelevantSchemesFlow',
    inputSchema: RelevantSchemesInputSchema,
    outputSchema: RelevantSchemesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
