import type { ContinentKey, NetworkStatus } from '../data/network';

export interface AboutMessages {
  seoTitle: string;
  seoDescription: string;
  hero: {
    badge: string;
    title: string;
    description: string;
  };
  mission: { eyebrow: string; title: string; text: string };
  vision: { eyebrow: string; title: string; text: string };
  connects: {
    badge: string;
    title: string;
    description: string;
    element: string;
    items: string[];
  };
  network: {
    title: string;
    description: string;
    servicesLabel: string;
    map: {
      label: string;
      scrollLabel: string;
      continents: Record<ContinentKey, string>;
    };
    legend: {
      nodes: Record<NetworkStatus, string>;
      routes: Record<NetworkStatus, string>;
    };
    stats: { value: string; label: string }[];
  };
  principles: {
    badge: string;
    title: string;
    description: string;
    items: { title: string; text: string }[];
  };
  verticals: {
    title: string;
    wallet: {
      badge: string;
      title: string;
      text: string;
      chips: string[];
      open: string;
      balance: string;
    };
  };
}
