export interface OpportunitiesMessages {
  seoTitle: string;
  seoDescription: string;
  hero: {
    badge: string;
    escrow: string;
    title: string;
    description: string;
    searchLabel: string;
    searchPlaceholder: string;
    serviceLabel: string;
    allServices: string;
    offer: string;
  };
  board: {
    eyebrow: string;
    title: string;
    count: (count: number) => string;
    empty: string;
    clear: string;
    viewMatch: string;
    reviews: (count: number) => string;
  };
  offer: {
    title: string;
    text: string;
    action: string;
  };
  principles: {
    eyebrow: string;
    title: string;
    description: string;
    items: { title: string; text: string }[];
  };
  safevault: {
    title: string;
    text: string;
  };
}
