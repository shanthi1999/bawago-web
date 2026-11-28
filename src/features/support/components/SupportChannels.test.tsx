import { screen } from '@testing-library/react';
import { site } from '@/shared/config';
import { renderWithProviders } from '@/test/utils';
import { useChatbot } from '../store/chatbot.store';
import { SupportChannels } from './SupportChannels';

describe('SupportChannels', () => {
  it('links to the support hotline', () => {
    renderWithProviders(<SupportChannels />);
    expect(screen.getByRole('link', { name: /Call hotline/ })).toHaveAttribute(
      'href',
      site.contact.phoneHref,
    );
  });

  it('opens the chatbot from the chat channel', async () => {
    const { user } = renderWithProviders(<SupportChannels />);

    await user.click(screen.getByRole('button', { name: /Start chat/ }));

    expect(useChatbot.getState().isOpen).toBe(true);
  });

  it('renders Indonesian copy', () => {
    renderWithProviders(<SupportChannels />, { locale: 'id' });
    expect(screen.getByText('Masih butuh bantuan?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Mulai chat/ })).toBeInTheDocument();
  });
});
