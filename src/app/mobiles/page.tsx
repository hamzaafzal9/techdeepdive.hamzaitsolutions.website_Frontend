import { InfoCard } from '@/components/info-card';
import { PageHeader } from '@/components/page-header';
import { SearchBar } from '@/components/search-bar';
import { mobileItems } from '@/lib/data';

export default function MobilesPage() {
  return (
    <main className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-8">
        <PageHeader
          title="Mobile Phone Information"
          description="Detailed specifications for all famous mobile phone brands."
        />
        <SearchBar />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mobileItems.map((item) => (
          <InfoCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}
