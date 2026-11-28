import { screen, within } from '@testing-library/react';
import { palettes, useThemeStore } from '@/shared/theme';
import { renderWithProviders } from '@/test/utils';
import { PalettePopover } from './PalettePopover';

describe('PalettePopover', () => {
  it('shows every preset and applies the selected palette', async () => {
    const { user } = renderWithProviders(<PalettePopover />);

    await user.click(screen.getByRole('button', { name: 'Brand theme palette' }));
    const panel = screen.getByRole('dialog', { name: 'Brand theme palette' });

    for (const palette of palettes) {
      expect(within(panel).getByRole('button', { name: palette.name })).toBeInTheDocument();
    }

    await user.click(within(panel).getByRole('button', { name: 'Royal Violet' }));

    expect(useThemeStore.getState().paletteId).toBe('violet');
    expect(within(panel).getByRole('button', { name: 'Royal Violet' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('switches color mode from the popover', async () => {
    const { user } = renderWithProviders(<PalettePopover />);

    await user.click(screen.getByRole('button', { name: 'Brand theme palette' }));
    await user.click(screen.getByRole('radio', { name: /Dark/ }));

    expect(useThemeStore.getState().mode).toBe('dark');
  });

  it('opens the Custom Color Studio', async () => {
    const { user } = renderWithProviders(<PalettePopover />);

    await user.click(screen.getByRole('button', { name: 'Brand theme palette' }));
    await user.click(screen.getByRole('button', { name: /Custom Color Studio/ }));

    expect(screen.queryByRole('dialog', { name: 'Brand theme palette' })).not.toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Custom Color Studio' })).toBeInTheDocument();
  });
});
