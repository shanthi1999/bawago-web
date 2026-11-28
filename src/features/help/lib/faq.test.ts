import type { ServiceConfig } from '@/features/services';
import { buildFaqItems, filterFaqs, GENERAL_CATEGORY } from './faq';

const service = (slug: string, faqs: ServiceConfig['faqs']) =>
  ({ slug, faqs }) as unknown as ServiceConfig;

const services = [
  service('ride', [
    { question: 'How are drivers verified?', answer: 'Identity and vehicle checks.' },
  ]),
  service('parcel', [{ question: 'Is my parcel protected?', answer: 'Covered by partners.' }]),
];

const general = { question: 'How does BawaGo work?', answer: 'It connects people.' };

describe('buildFaqItems', () => {
  it('puts the general question first, then each service FAQ tagged with its slug', () => {
    const items = buildFaqItems(services, general);

    expect(items.map((item) => [item.category, item.question])).toEqual([
      [GENERAL_CATEGORY, 'How does BawaGo work?'],
      ['ride', 'How are drivers verified?'],
      ['parcel', 'Is my parcel protected?'],
    ]);
  });

  it('gives every item a unique id', () => {
    const ids = buildFaqItems(services, general).map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('filterFaqs', () => {
  const items = buildFaqItems(services, general);

  it('filters by category', () => {
    expect(filterFaqs(items, { query: '', category: 'parcel' }).map((item) => item.id)).toEqual([
      'parcel-0',
    ]);
  });

  it('searches question and answer text', () => {
    expect(filterFaqs(items, { query: 'VEHICLE', category: 'all' }).map((item) => item.id)).toEqual(
      ['ride-0'],
    );
  });

  it('applies the category and the search together', () => {
    expect(filterFaqs(items, { query: 'verified', category: 'parcel' })).toEqual([]);
  });

  it('shows everything for an empty search in the all category', () => {
    expect(filterFaqs(items, { query: '  ', category: 'all' })).toHaveLength(items.length);
  });
});
