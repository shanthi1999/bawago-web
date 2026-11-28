import { screen } from '@testing-library/react';
import { useThemeStore } from '@/shared/theme';
import { renderWithProviders } from '@/test/utils';
import { ModeToggle } from './ModeToggle';

describe('ModeToggle', () => {
  it('toggles between light and dark mode', async () => {
    const { user } = renderWithProviders(<ModeToggle />);

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }));

    expect(useThemeStore.getState().mode).toBe('dark');
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument();
  });

  it('uses Indonesian labels', () => {
    renderWithProviders(<ModeToggle />, { locale: 'id' });
    expect(screen.getByRole('button', { name: /mode gelap/i })).toBeInTheDocument();
  });
});
