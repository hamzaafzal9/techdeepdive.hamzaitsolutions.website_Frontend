import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Post } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function BlogPostCard({ post }: { post: Post }) {
  const image = PlaceHolderImages.find((img) => img.id === post.imageId);

  return (
    <Link href="#" className="group" target="_blank" rel="noopener noreferrer">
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
          <Badge variant="outline" className="mb-2 border-accent text-accent">{post.category}</Badge>
          <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors">
            {post.title}
          </CardTitle>
          <p className="mt-2 text-muted-foreground">{post.excerpt}</p>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex justify-between items-center">
            <span className="text-sm text-muted-foreground">{post.date}</span>
            <div className="flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Read More <ArrowRight className="ml-2 h-4 w-4" />
            </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
