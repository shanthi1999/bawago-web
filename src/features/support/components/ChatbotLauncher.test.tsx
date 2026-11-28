import { screen, within } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { useChatbot } from '../store/chatbot.store';
import { ChatbotLauncher } from './ChatbotLauncher';

describe('ChatbotLauncher', () => {
  it('opens the assistant with quick replies', async () => {
    const { user } = renderWithProviders(<ChatbotLauncher />);

    await user.click(screen.getByRole('button', { name: 'Chat with CLEO' }));

    const dialog = screen.getByRole('dialog', { name: 'BawaBot chat' });
    expect(within(dialog).getByText(/I am CLEO/)).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: 'Track my ride' })).toBeInTheDocument();
  });

  it('closes from inside the panel', async () => {
    const { user } = renderWithProviders(<ChatbotLauncher />);
    await user.click(screen.getByRole('button', { name: 'Chat with CLEO' }));

    const dialog = screen.getByRole('dialog', { name: 'BawaBot chat' });
    await user.click(within(dialog).getByRole('button', { name: 'Close chat' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(useChatbot.getState().isOpen).toBe(false);
  });

  it('is translated for Indonesian', () => {
    renderWithProviders(<ChatbotLauncher />, { locale: 'id' });
    expect(screen.getByRole('button', { name: 'Chat dengan CLEO' })).toBeInTheDocument();
  });
});
