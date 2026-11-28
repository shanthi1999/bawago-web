import { screen, within } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { Navbar } from './Navbar';

describe('Navbar', () => {
  it('renders the main navigation and marks the active route', () => {
    renderWithProviders(<Navbar />, { route: '/wallet' });
    const nav = screen.getByRole('navigation', { name: 'Main' });

    expect(within(nav).getByRole('link', { name: 'Services' })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: 'Wallet' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('translates labels for Indonesian', () => {
    renderWithProviders(<Navbar />, { locale: 'id' });
    const nav = screen.getByRole('navigation', { name: 'Main' });

    expect(within(nav).getByRole('link', { name: 'Layanan' })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: 'Dompet' })).toBeInTheDocument();
  });

  it('renders the actions slot', () => {
    renderWithProviders(<Navbar actions={<span>Preferences slot</span>} />);
    expect(screen.getByText('Preferences slot')).toBeInTheDocument();
  });

  it('opens and closes the mobile menu', async () => {
    const { user } = renderWithProviders(
      <Navbar mobileActions={<span>Mobile preferences</span>} />,
    );
    const toggle = screen.getByRole('button', { name: 'Open menu' });

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toBeInTheDocument();
    expect(screen.getByText('Mobile preferences')).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');

    await user.click(screen.getByRole('button', { name: 'Close menu' }));

    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
  });
});
