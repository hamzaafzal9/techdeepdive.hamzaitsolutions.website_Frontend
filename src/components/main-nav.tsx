"use client";

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Code2, Cpu, Home, Lightbulb, Smartphone } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function MainNav() {
  const pathname = usePathname();

  const menuItems = [
    { href: '/', label: 'Home', icon: <Home />, isActive: pathname === '/' },
    { href: '/hardware', label: 'Hardware', icon: <Cpu />, isActive: pathname.startsWith('/hardware') },
    { href: '/software', label: 'Software', icon: <Code2 />, isActive: pathname.startsWith('/software') },
    { href: '/mobiles', label: 'Mobiles', icon: <Smartphone />, isActive: pathname.startsWith('/mobiles') },
    { href: '/suggest-topics', label: 'Topic Suggester', icon: <Lightbulb />, isActive: pathname.startsWith('/suggest-topics') },
  ];

  return (
    <SidebarMenu>
      {menuItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton asChild isActive={item.isActive} tooltip={item.label}>
            <Link
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
