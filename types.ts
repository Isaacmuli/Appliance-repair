import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
}

export interface NavItem {
  label: string;
  href: string;
}