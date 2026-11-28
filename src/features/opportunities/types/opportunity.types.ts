export interface Opportunity {
  id: string;
  /** Slug of a service in the services registry. */
  service: string;
  title: string;
  route?: string;
  schedule?: string;
  provider?: string;
  providerRole?: string;
  price: string;
  priceNote?: string;
  capacity?: string;
  rating: number;
  reviews: number;
}

export interface OpportunityFilters {
  query: string;
  /** A service slug, or `all`. */
  service: string;
}
