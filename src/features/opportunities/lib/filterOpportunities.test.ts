import { opportunities } from '../data/opportunities';
import { filterOpportunities } from './filterOpportunities';

describe('filterOpportunities', () => {
  it('returns everything when no filter is set', () => {
    expect(filterOpportunities(opportunities, { query: '', service: 'all' })).toHaveLength(
      opportunities.length,
    );
  });

  it('filters by service', () => {
    const results = filterOpportunities(opportunities, { query: '', service: 'fresh' });

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((item) => item.service === 'fresh')).toBe(true);
  });

  it('matches route, title and provider case-insensitively', () => {
    const byRoute = filterOpportunities(opportunities, { query: 'BENGALURU', service: 'all' });
    expect(byRoute.map((item) => item.id)).toContain('ride-hyd-blr');

    const byProvider = filterOpportunities(opportunities, { query: 'vikram', service: 'all' });
    expect(byProvider.map((item) => item.id)).toEqual(['ride-hyd-blr']);
  });

  it('combines the service filter with the search', () => {
    const results = filterOpportunities(opportunities, { query: 'dubai', service: 'ride' });

    expect(results.map((item) => item.id)).toEqual(['ride-dxb-auh']);
  });

  it('ignores surrounding whitespace in the query', () => {
    const results = filterOpportunities(opportunities, { query: '   ', service: 'all' });

    expect(results).toHaveLength(opportunities.length);
  });

  it('returns nothing for an unknown search', () => {
    expect(filterOpportunities(opportunities, { query: 'zzz-no-match', service: 'all' })).toEqual(
      [],
    );
  });
});
