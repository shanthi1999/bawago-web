import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { serviceRegistry } from '../data/registry';
import { CategoryGrid } from './CategoryGrid';

describe('CategoryGrid', () => {
  it('renders a tile for every registered service', async () => {
    renderWithProviders(<CategoryGrid />);
    for (const service of serviceRegistry) {
      expect(await screen.findByText(service.shortName)).toBeInTheDocument();
    }
  });

  it('links services to their detail page or custom href', async () => {
    renderWithProviders(<CategoryGrid />);
    const ride = await screen.findByRole('link', { name: /Ride/ });
    expect(ride).toHaveAttribute('href', '/services/ride');
    const wallet = await screen.findByRole('link', { name: /Wallet/ });
    expect(wallet).toHaveAttribute('href', '/wallet');
  });
});
