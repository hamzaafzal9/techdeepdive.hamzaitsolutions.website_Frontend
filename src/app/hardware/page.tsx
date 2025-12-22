import { InfoCard } from '@/components/info-card';
import { PageHeader } from '@/components/page-header';
import { hardwareItems } from '@/lib/data';

export default function HardwarePage() {
  return (
    <main className="container mx-auto py-8 px-4">
      <PageHeader
        title="Hardware Database"
        description="Explore detailed specifications and guides for computer components."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {hardwareItems.map((item) => (
          <InfoCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}
