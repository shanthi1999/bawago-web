import { fireEvent, screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { TransactionList } from './TransactionList';

describe('TransactionList', () => {
  it('filters to money-in transactions', async () => {
    renderWithProviders(<TransactionList />);
    expect(await screen.findByText('BawaGo Ride', {}, { timeout: 2000 })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Money in' }));

    expect(screen.queryByText('BawaGo Ride')).not.toBeInTheDocument();
    expect(screen.getByText('Top up via BCA')).toBeInTheDocument();
  });
});
