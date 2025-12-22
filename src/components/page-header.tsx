import type { FC } from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
}

export const PageHeader: FC<PageHeaderProps> = ({ title, description }) => {
  return (
    <div className="mb-8">
      <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
        {title}
      </h1>
      {description && (
        <p className="mt-2 text-lg text-foreground/80">{description}</p>
      )}
    </div>
  );
};