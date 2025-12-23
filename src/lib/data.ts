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

export const hardwareItems: InfoItem[] = [
    {
        id: 'cpu-1',
        name: 'Processors (CPU)',
        description: 'The brain of the computer. Explore guides on Intel, AMD, and more.',
        imageId: 'cpu-deep-dive'
    },
    {
        id: 'gpu-1',
        name: 'Graphics Cards (GPU)',
        description: 'Powering everything from gaming to AI. Compare NVIDIA, AMD, and Intel GPUs.',
        imageId: 'gpu-explained'
    },
    {
        id: 'ram-1',
        name: 'Memory (RAM)',
        description: 'Understand DDR4 vs. DDR5, speeds, and how much RAM you really need.',
        imageId: 'ram-guide'
    },
    {
        id: 'motherboard-1',
        name: 'Motherboards',
        description: 'The backbone of your PC. Learn about chipsets, form factors, and connectivity.',
        imageId: 'motherboard-guide'
    },
    {
        id: 'storage-1',
        name: 'Storage (SSD & HDD)',
        description: 'From lightning-fast NVMe SSDs to high-capacity HDDs, find the right storage solution.',
        imageId: 'storage-guide'
    }
];

export const softwareItems: InfoItem[] = [
    {
        id: 'os-1',
        name: 'Windows 11',
        description: 'Tips, tricks, and tutorials for Microsoft\'s latest operating system.',
        imageId: 'windows-11-tips'
    },
    {
        id: 'os-2',
        name: 'macOS Sonoma',
        description: 'Get the most out of your Mac with our guides on Apple\'s desktop OS.',
        imageId: 'macos-sonoma-features'
    },
    {
        id: 'app-1',
        name: 'VS Code Extensions',
        description: 'Boost your productivity with these must-have extensions for developers.',
        imageId: 'vs-code-extensions'
    },
    {
        id: 'linux-distro-1',
        name: 'Linux Distributions',
        description: 'Explore the world of open-source with guides on Ubuntu, Fedora, and more.',
        imageId: 'linux-distros'
    },
    {
        id: 'browser-1',
        name: 'Browser Comparisons',
        description: 'Chrome vs. Firefox vs. Edge vs. Safari. Which browser reigns supreme?',
        imageId: 'browser-wars'
    }
];

export const mobileItems: InfoItem[] = [
    {
        id: 'mobile-1',
        name: 'Samsung Galaxy Series',
        description: 'Explore the latest features and specs of Samsung\'s flagship phones.',
        imageId: 'samsung-galaxy-s24'
    },
    {
        id: 'mobile-2',
        name: 'Apple iPhone',
        description: 'From the camera systems to iOS deep dives, everything you need to know.',
        imageId: 'iphone-15-pro'
    },
    {
        id: 'mobile-3',
        name: 'Google Pixel',
        description: 'Discover the power of AI and computational photography in Google\'s phones.',
        imageId: 'google-pixel-8'
    },
    {
        id: 'oneplus-1',
        name: 'OnePlus Devices',
        description: 'Known for their "Never Settle" philosophy, explore the best from OnePlus.',
        imageId: 'oneplus-phone'
    },
    {
        id: 'mobile-os-1',
        name: 'Android vs. iOS',
        description: 'A detailed comparison between the two dominant mobile operating systems.',
        imageId: 'android-vs-ios'
    }
];
