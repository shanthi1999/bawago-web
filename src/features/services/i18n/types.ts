import type { ServiceCategory } from '../types/service.types';

export type When = 'now' | 'later' | 'tomorrow' | 'weekend';

export interface ServicesMessages {
  categories: Record<ServiceCategory, string>;
  section: { eyebrow: string; title: string; description: string; partner: string };
  tile: {
    soon: string;
    comingSoon: string;
    book: (name: string) => string;
    open: (name: string) => string;
  };
  booking: {
    form: string;
    service: string;
    serviceHeading: string;
    pickup: string;
    pickupPlaceholder: string;
    destination: string;
    destinationPlaceholder: string;
    when: string;
    whenHeading: string;
    whenOptions: Record<When, { label: string; description: string }>;
    search: string;
  };
  detail: {
    home: string;
    services: string;
    join: string;
    help: string;
    verified: string;
    kyc: string;
    optionsEyebrow: (name: string) => string;
    optionsTitle: (name: string) => string;
    learnMore: string;
    howEyebrow: string;
    howTitle: string;
    faqTitle: string;
    faqDescription: (name: string) => string;
    stillQuestions: string;
    teamAvailable: (hours: string) => string;
    hours: string;
    relatedEyebrow: string;
    relatedTitle: string;
    allServices: string;
  };
}
