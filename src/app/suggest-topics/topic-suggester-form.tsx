"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { getTopicSuggestions, type FormState } from './actions';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Lightbulb, LoaderCircle, Search } from 'lucide-react';

const initialState: FormState = {
  message: '',
  errors: null,
  suggestedTopics: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <LoaderCircle className="animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Search />
          Suggest Topics
        </>
      )}
    </Button>
  );
}

export function TopicSuggesterForm() {
  const [state, formAction] = useFormState(getTopicSuggestions, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.message !== 'Success! Here are your suggested topics.') {
      toast({
        title: state.errors ? 'Validation Error' : 'AI Tool',
        description: state.message,
        variant: state.errors ? 'destructive' : 'default',
      });
    }
  }, [state, toast]);

  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle>Content Idea Generator</CardTitle>
          <CardDescription>
            Enter your interests and current trends to get blog topic ideas.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="userInterests">Your Interests</Label>
            <Textarea
              id="userInterests"
              name="userInterests"
              placeholder="e.g., custom PC building, mobile gaming, open-source software"
              rows={3}
            />
            {state.errors?.userInterests && (
              <p className="text-sm text-destructive">{state.errors.userInterests.join(', ')}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="currentTechTrends">Current Tech Trends</Label>
            <Textarea
              id="currentTechTrends"
              name="currentTechTrends"
              placeholder="e.g., AI in creative apps, foldable phones, 8K gaming"
              rows={3}
            />
            {state.errors?.currentTechTrends && (
              <p className="text-sm text-destructive">{state.errors.currentTechTrends.join(', ')}</p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>

      {state.suggestedTopics && state.suggestedTopics.length > 0 && (
        <div className="p-6 pt-0">
          <h3 className="text-lg font-headline font-semibold mb-4 text-accent">Suggested Topics</h3>
          <ul className="space-y-3">
            {state.suggestedTopics.map((topic, index) => (
              <li key={index} className="flex items-start gap-3 p-3 bg-secondary/50 rounded-lg">
                <Lightbulb className="h-5 w-5 mt-1 text-primary shrink-0"/>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
