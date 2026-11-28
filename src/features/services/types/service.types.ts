import type { IconType } from '@/shared/types';

export type ServiceStatus = 'live' | 'coming-soon';

export type ServiceCategory = 'mobility' | 'logistics' | 'lifestyle' | 'marketplace' | 'finance';

export interface ServiceOffering {
  title: string;
  description: string;
  icon: IconType;
}

export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceConfig {
  slug: string;
  name: string;
  shortName: string;
  category: ServiceCategory;
  tagline: string;
  summary: string;
  icon: IconType;
  color: string;
  image: string;
  status: ServiceStatus;
  href?: string;
  hero: {
    title: string;
    description: string;
  };
  highlights: string[];
  offerings: ServiceOffering[];
  steps: ServiceStep[];
  faqs: ServiceFaq[];
}

export interface ServiceText {
  tagline: string;
  summary: string;
  hero: ServiceConfig['hero'];
  highlights: string[];
  offerings: Omit<ServiceOffering, 'icon'>[];
  steps: ServiceStep[];
  faqs: ServiceFaq[];
}
