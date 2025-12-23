import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { InfoItem } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

export function InfoCard({ item }: { item: InfoItem }) {
  const image = PlaceHolderImages.find((img) => img.id === item.imageId);

  return (
    <Link
      href="#"
      className="group"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Card className="h-full overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            {image && (
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors">
            {item.name}
          </CardTitle>
          <p className="mt-2 text-muted-foreground">{item.description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
