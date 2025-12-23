export type Post = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  imageId: string;
};

export type InfoItem = {
  id:string;
  name: string;
  description: string;
  imageId: string;
};

export const blogPosts: Post[] = [
  {
    id: '1',
    title: 'The Ultimate Guide to Building Your Own PC in 2024',
    excerpt: 'From picking the right components to the final boot-up, we walk you through every step of building your dream machine.',
    category: 'Hardware',
    date: '2024-07-15',
    imageId: 'pc-build-guide',
  },
  {
    id: '2',
    title: 'Windows vs. macOS vs. Linux: Which OS is Right for You?',
    excerpt: 'A comprehensive comparison of the major desktop operating systems to help you choose the perfect one for your needs.',
    category: 'Software',
    date: '2024-07-12',
    imageId: 'os-comparison',
  },
  {
    id: '3',
    title: 'Best Flagship Smartphones of the Year',
    excerpt: 'We review and rank the top mobile devices from Apple, Samsung, Google, and more to find the best of the best.',
    category: 'Mobiles',
    date: '2024-07-10',
    imageId: 'best-smartphones-2024',
  },
  {
    id: '4',
    title: 'CPU Deep Dive: Understanding Cores, Threads, and Clock Speeds',
    excerpt: 'Demystifying the specifications of modern processors to make your next CPU purchase an informed one.',
    category: 'Hardware',
    date: '2024-07-08',
    imageId: 'cpu-deep-dive',
  },
  {
    id: '5',
    title: ' Mastering Your Workflow: Top 10 VS Code Extensions',
    excerpt: 'Boost your productivity with these essential extensions for Visual Studio Code, covering everything from debugging to Docker.',
    category: 'Software',
    date: '2024-07-18',
    imageId: 'vs-code-extensions',
  },
  {
    id: '6',
    title: 'The Foldable Revolution: Are Folding Phones Ready for Primetime?',
    excerpt: 'We examine the pros and cons of the latest foldable devices and whether they are worth the premium price tag.',
    category: 'Mobiles',
    date: '2024-07-16',
    imageId: 'foldable-phone',
  },
];

export const hardwareItems: InfoItem[] = Array.from({ length: 50 }, (_, i) => {
    const id = i + 1;
    return {
        id: `hardware-${id}`,
        name: `Hardware Component ${id}`,
        description: `This is a detailed description for hardware component ${id}. Learn all about its specs, performance, and use cases.`,
        imageId: `hardware-item-${id}`
    };
});

export const softwareItems: InfoItem[] = Array.from({ length: 50 }, (_, i) => {
    const id = i + 1;
    return {
        id: `software-${id}`,
        name: `Software Application ${id}`,
        description: `This is a guide for software application ${id}. Discover its features, tutorials, and pro tips to master it.`,
        imageId: `software-item-${id}`
    };
});

export const mobileItems: InfoItem[] = Array.from({ length: 50 }, (_, i) => {
    const id = i + 1;
    return {
        id: `mobile-${id}`,
        name: `Mobile Device ${id}`,
        description: `Explore the review of mobile device ${id}. We cover its camera, battery life, performance, and value for money.`,
        imageId: `mobile-item-${id}`
    };
});
