import { InfoCard } from '@/components/info-card';
import { PageHeader } from '@/components/page-header';
import { SearchBar } from '@/components/search-bar';
import { softwareItems } from '@/lib/data';

export default function SoftwarePage() {
  return (
    <main className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-8">
        <PageHeader
          title="Software Guides"
          description="Tutorials and guides on various software applications and operating systems."
        />
        <SearchBar />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {softwareItems.map((item) => (
          <InfoCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}
