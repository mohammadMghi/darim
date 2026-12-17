import { ClipboardList, HandCoins, Settings, type LucideIcon } from 'lucide-react';

export type NavItem = { title: string; href: string; icon: LucideIcon };

export const reqNav: NavItem[] = [
  { title: 'درخواست‌ها', href: '/requests', icon: ClipboardList },
  { title: 'پیشنهادات من', href: '/proposals', icon: HandCoins },
  { title: 'تنظیمات', href: '/settings', icon: Settings },
];

export const proNav: NavItem[] = [
  { title: 'درخواست‌ها', href: '/requests', icon: ClipboardList },
  { title: 'پیشنهادات من', href: '/proposals', icon: HandCoins },
  { title: 'تنظیمات', href: '/settings', icon: Settings },
];