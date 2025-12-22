import { PageHeader } from '@/components/page-header';
import { TopicSuggesterForm } from './topic-suggester-form';

export default function SuggestTopicsPage() {
  return (
    <main className="container mx-auto py-8 px-4">
      <PageHeader
        title="AI Topic Suggester"
        description="Leverage AI to generate relevant blog post topics based on your interests and current tech trends."
      />
      <div className="mt-8 max-w-2xl mx-auto">
        <TopicSuggesterForm />
      </div>
    </main>
  );
}
