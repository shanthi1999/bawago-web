import type { Opportunity, OpportunityFilters } from '../types/opportunity.types';

export const filterOpportunities = (
  items: readonly Opportunity[],
  { query, service }: OpportunityFilters,
): Opportunity[] => {
  const needle = query.trim().toLowerCase();

  return items.filter((item) => {
    if (service !== 'all' && item.service !== service) return false;
    if (!needle) return true;

    return [item.title, item.route, item.provider, item.providerRole, item.capacity]
      .filter((value): value is string => Boolean(value))
      .some((value) => value.toLowerCase().includes(needle));
  });
};
