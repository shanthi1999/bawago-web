import { screen } from '@testing-library/react';
import { formatCurrency } from '@/shared/lib';
import { renderWithProviders } from '@/test/utils';
import { mockSummary } from '../mocks/wallet.mock';
import { BalanceCard } from './BalanceCard';

const normalize = (value: string) => value.replace(/\s+/g, ' ');

describe('BalanceCard', () => {
  it('shows the wallet balance once loaded', async () => {
    renderWithProviders(<BalanceCard />);

    expect(
      await screen.findByText(normalize(formatCurrency(mockSummary.balance, mockSummary.currency))),
    ).toBeInTheDocument();
    expect(screen.getByText('Total balance')).toBeInTheDocument();
  });

  it('masks and reveals amounts', async () => {
    const { user } = renderWithProviders(<BalanceCard />);
    await screen.findByText(normalize(formatCurrency(mockSummary.balance, mockSummary.currency)));

    await user.click(screen.getByRole('button', { name: 'Hide balance' }));

    expect(screen.getAllByText('Rp ••••••')).toHaveLength(3);

    await user.click(screen.getByRole('button', { name: 'Show balance' }));

    expect(screen.queryByText('Rp ••••••')).not.toBeInTheDocument();
  });

  it('hides the monthly breakdown in compact mode', async () => {
    renderWithProviders(<BalanceCard compact />);
    await screen.findByText(normalize(formatCurrency(mockSummary.balance, mockSummary.currency)));

    expect(screen.queryByText('Money in')).not.toBeInTheDocument();
  });
});
