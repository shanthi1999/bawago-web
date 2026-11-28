import { screen } from '@testing-library/react';
import { useLocaleStore } from '@/shared/i18n';
import { renderWithProviders } from '@/test/utils';
import { LanguageMenu } from './LanguageMenu';

describe('LanguageMenu', () => {
  it('lists supported languages and switches locale', async () => {
    const { user } = renderWithProviders(<LanguageMenu />);

    await user.click(screen.getByRole('button', { name: 'Language: English' }));

    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(2);
    expect(screen.getByRole('option', { name: /English/ })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    await user.click(screen.getByRole('option', { name: /Bahasa Indonesia/ }));

    expect(useLocaleStore.getState().locale).toBe('id');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Bahasa: Bahasa Indonesia' })).toBeInTheDocument();
  });

  it('closes with Escape', async () => {
    const { user } = renderWithProviders(<LanguageMenu />);
    const trigger = screen.getByRole('button', { name: 'Language: English' });

    await user.click(trigger);
    await user.keyboard('{Escape}');

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
