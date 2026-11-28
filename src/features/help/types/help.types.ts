export interface FaqItem {
  id: string;
  /** `general`, or the slug of a service in the services registry. */
  category: string;
  question: string;
  answer: string;
}

export interface HelpFilters {
  query: string;
  /** A category, or `all`. */
  category: string;
}
