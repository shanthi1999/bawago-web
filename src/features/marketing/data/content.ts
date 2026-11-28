import {
  Bike,
  Building2,
  ChefHat,
  Compass,
  Eye,
  Headphones,
  HeartHandshake,
  Home,
  KeyRound,
  Leaf,
  Luggage,
  MapPinned,
  Rocket,
  ShieldCheck,
  Target,
  Truck,
  Users,
  WalletCards,
  type LucideIcon,
} from 'lucide-react';

export const accentColor = 'accent';

export const vmpIcons: LucideIcon[] = [Eye, Target, Compass];

export const valueIcons: LucideIcon[] = [Users, KeyRound, HeartHandshake, Building2, Leaf];

export const valueColors = [accentColor, '#f59e0b', '#ec4899', '#6366f1', '#10b981'];

export const whyChooseVisuals: { icon: LucideIcon; color: string }[] = [
  { icon: ShieldCheck, color: accentColor },
  { icon: MapPinned, color: '#4552ea' },
  { icon: WalletCards, color: '#0f766e' },
  { icon: Headphones, color: '#e11d48' },
];

export const providerIcons: LucideIcon[] = [Bike, Truck, ChefHat, Home, Luggage, Rocket];
