import { fireEvent, screen, within } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import type { ServiceConfig } from '@/features/services';
import { buildFaqItems } from '../lib/faq';
import { FaqPanel } from './FaqPanel';

const services = [
  {
    slug: 'ride',
    shortName: 'Ride',
    name: 'BawaGo Ride',
    faqs: [{ question: 'Are drivers verified?', answer: 'Yes, every driver is checked.' }],
  },
  {
    slug: 'parcel',
    shortName: 'Parcel',
    name: 'BawaGo Parcel',
    faqs: [{ question: 'Is my parcel protected?', answer: 'Escrow holds the payment.' }],
  },
] as unknown as ServiceConfig[];

const items = buildFaqItems(services, {
  question: 'How does BawaGo work?',
  answer: 'Travellers and senders are matched.',
});

const renderPanel = (query = '', onClearQuery = vi.fn()) =>
  renderWithProviders(
    <FaqPanel items={items} services={services} query={query} onClearQuery={onClearQuery} />,
  );

describe('FaqPanel', () => {
  it('shows every question with a count for each category', () => {
    renderPanel();

    const nav = screen.getByRole('navigation');
    expect(within(nav).getByRole('button', { name: /All topics/ })).toHaveTextContent('3');
    expect(within(nav).getByRole('button', { name: /Ride/ })).toHaveTextContent('1');
    expect(screen.getByText('Are drivers verified?')).toBeInTheDocument();
    expect(screen.getByText('Is my parcel protected?')).toBeInTheDocument();
  });

  it('narrows the list when a category is selected', () => {
    renderPanel();

    fireEvent.click(within(screen.getByRole('navigation')).getByRole('button', { name: /Parcel/ }));

    expect(screen.getByText('Is my parcel protected?')).toBeInTheDocument();
    expect(screen.queryByText('Are drivers verified?')).not.toBeInTheDocument();
  });

  it('expands an answer when its question is clicked', () => {
    renderPanel();

    const question = screen.getByRole('button', { name: /Are drivers verified\?/ });
    expect(question).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(question);

    expect(question).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Yes, every driver is checked.')).toBeInTheDocument();
  });

  it('offers to clear a search that has no matches', () => {
    const onClearQuery = vi.fn();
    renderPanel('zzz-no-match', onClearQuery);

    expect(
      screen.getByText('No questions match your search. Try a different keyword or topic.'),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(onClearQuery).toHaveBeenCalledTimes(1);
  });
});
