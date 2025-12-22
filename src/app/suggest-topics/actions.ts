'use server';

import { suggestRelevantTopics } from '@/ai/flows/suggest-relevant-topics';
import { z } from 'zod';

const formSchema = z.object({
  userInterests: z.string().min(3, 'Please enter at least a few interests.'),
  currentTechTrends: z.string().min(3, 'Please enter at least a few tech trends.'),
});

export type FormState = {
    message: string;
    errors?: {
        userInterests?: string[];
        currentTechTrends?: string[];
    } | null;
    suggestedTopics?: string[] | null;
}

export async function getTopicSuggestions(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    userInterests: formData.get('userInterests'),
    currentTechTrends: formData.get('currentTechTrends'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data. Please check the errors below.',
      errors: validatedFields.error.flatten().fieldErrors,
      suggestedTopics: null,
    };
  }

  try {
    const result = await suggestRelevantTopics(validatedFields.data);
    const topics = result.suggestedTopics.split(',').map(topic => topic.trim()).filter(Boolean);
    
    if (topics.length === 0) {
        return {
            message: "The AI couldn't generate topics based on your input. Try being more specific.",
            suggestedTopics: null,
            errors: null,
        }
    }

    return {
      message: 'Success! Here are your suggested topics.',
      suggestedTopics: topics,
      errors: null,
    };
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    return {
      message: 'An unexpected error occurred on the server. Please try again later.',
      suggestedTopics: null,
      errors: null,
    };
  }
}
