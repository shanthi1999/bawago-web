import { screen } from '@testing-library/react';
import { customPaletteId, useThemeStore } from '@/shared/theme';
import { renderWithProviders } from '@/test/utils';
import { ColorStudio } from './ColorStudio';

const renderStudio = () => {
  const onClose = vi.fn();
  return { onClose, ...renderWithProviders(<ColorStudio open onClose={onClose} />) };
};

describe('ColorStudio', () => {
  it('rejects an invalid hex code', async () => {
    const { user } = renderStudio();
    const input = screen.getByRole('textbox', { name: 'Pick any color' });

    await user.clear(input);
    await user.type(input, '#XYZ');
    await user.click(screen.getByRole('button', { name: 'Apply' }));

    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/valid hex code/)).toBeInTheDocument();
    expect(useThemeStore.getState().paletteId).not.toBe(customPaletteId);
  });

  it('applies a valid custom accent', async () => {
    const { user } = renderStudio();
    const input = screen.getByRole('textbox', { name: 'Pick any color' });

    await user.clear(input);
    await user.type(input, '#0738D9');
    await user.click(screen.getByRole('button', { name: 'Apply' }));

    expect(useThemeStore.getState()).toMatchObject({
      paletteId: customPaletteId,
      customAccent: '#0738d9',
    });
    expect(screen.getByText('(#0738d9)')).toBeInTheDocument();
  });

  it('selects presets from the curated list', async () => {
    const { user } = renderStudio();

    await user.click(screen.getByRole('button', { name: /Ocean Blue/ }));

    expect(useThemeStore.getState().paletteId).toBe('ocean');
    expect(screen.getByRole('button', { name: /Ocean Blue/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('toggles dark mode from the live preview', async () => {
    const { user } = renderStudio();

    await user.click(screen.getByRole('switch'));

    expect(useThemeStore.getState().mode).toBe('dark');
  });

  it('closes from the header and footer buttons', async () => {
    const { user, onClose } = renderStudio();

    await user.click(screen.getByRole('button', { name: 'Close color studio' }));
    await user.click(screen.getByRole('button', { name: 'Done' }));

    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
