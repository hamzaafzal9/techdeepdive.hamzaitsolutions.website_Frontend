'use server';

/**
 * @fileOverview AI agent to suggest relevant blog post topics based on current tech trends and user interests.
 *
 * - suggestRelevantTopics - A function that suggests relevant blog post topics.
 * - SuggestRelevantTopicsInput - The input type for the suggestRelevantTopics function.
 * - SuggestRelevantTopicsOutput - The return type for the suggestRelevantTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelevantTopicsInputSchema = z.object({
  userInterests: z
    .string()
    .describe('A comma-separated list of user interests in technology.'),
  currentTechTrends: z
    .string()
    .describe('A comma-separated list of current trends in technology.'),
});
export type SuggestRelevantTopicsInput = z.infer<typeof SuggestRelevantTopicsInputSchema>;

const SuggestRelevantTopicsOutputSchema = z.object({
  suggestedTopics: z
    .string()
    .describe('A comma-separated list of suggested blog post topics.'),
});
export type SuggestRelevantTopicsOutput = z.infer<typeof SuggestRelevantTopicsOutputSchema>;

export async function suggestRelevantTopics(
  input: SuggestRelevantTopicsInput
): Promise<SuggestRelevantTopicsOutput> {
  return suggestRelevantTopicsFlow(input);
}

const suggestRelevantTopicsPrompt = ai.definePrompt({
  name: 'suggestRelevantTopicsPrompt',
  input: {schema: SuggestRelevantTopicsInputSchema},
  output: {schema: SuggestRelevantTopicsOutputSchema},
  prompt: `You are a blog post topic suggestion expert, specializing in technology.

You are provided with the user's interests and current technology trends.  Suggest blog post topics which are most likely to be relevant and attractive to the user, and which align with Adsense requirements.

User Interests: {{{userInterests}}}
Current Tech Trends: {{{currentTechTrends}}}

Suggested Topics:`,
});

const suggestRelevantTopicsFlow = ai.defineFlow(
  {
    name: 'suggestRelevantTopicsFlow',
    inputSchema: SuggestRelevantTopicsInputSchema,
    outputSchema: SuggestRelevantTopicsOutputSchema,
  },
  async input => {
    const {output} = await suggestRelevantTopicsPrompt(input);
    return output!;
  }
);
