import { BlogPostCard } from '@/components/blog-post-card';
import { PageHeader } from '@/components/page-header';
import { blogPosts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { SearchBar } from '@/components/search-bar';

export default function Home() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === 'hero-background'
  );

  return (
    <div className="w-full">
      <section className="relative w-full h-[50vh] flex items-center justify-center text-center overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover z-0"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-background/70 z-10" />
        <div className="z-20 relative max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary animate-fade-in-down">
            Hamza IT Solutions
          </h1>
          <p className="mt-4 text-lg md:text-xl text-foreground/80 animate-fade-in-up">
            Your daily source for tech news, reviews, and guides.
          </p>
        </div>
      </section>

      <main className="container mx-auto py-12 px-4">
        <div className="flex justify-between items-center mb-8">
            <PageHeader title="Latest Articles" />
            <SearchBar />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </main>
    </div>
  );
}
