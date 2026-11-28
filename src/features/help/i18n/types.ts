export interface HelpMessages {
  seoTitle: string;
  seoDescription: string;
  hero: {
    badge: string;
    title: string;
    description: string;
    searchLabel: string;
    searchPlaceholder: string;
    popularLabel: string;
    popularTerms: string[];
  };
  trust: {
    title: string;
    items: { label: string; value: string; text: string }[];
  };
  directory: {
    eyebrow: string;
    title: string;
    description: string;
    open: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    all: string;
    general: string;
    count: (n: number) => string;
    empty: string;
    clear: string;
    generalQuestion: string;
    generalAnswer: string;
  };
  assistance: {
    title: string;
    text: string;
    call: string;
    email: string;
    chat: string;
    chatText: string;
    hours: string;
  };
}
