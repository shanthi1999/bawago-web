import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { serviceRegistry } from '../data/registry';
import { ServiceFaq } from './ServiceFaq';

const service = serviceRegistry.find((item) => item.faqs.length > 1)!;
const [first, second] = service.faqs;

describe('ServiceFaq', () => {
  it('opens the first question by default', () => {
    renderWithProviders(<ServiceFaq service={service} />);

    expect(screen.getByRole('button', { name: first!.question })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByText(first!.answer)).toBeInTheDocument();
  });

  it('shows one answer at a time and can collapse', async () => {
    const { user } = renderWithProviders(<ServiceFaq service={service} />);
    const secondButton = screen.getByRole('button', { name: second!.question });

    await user.click(secondButton);

    expect(secondButton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: first!.question })).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    await user.click(secondButton);

    expect(secondButton).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText(second!.answer)).not.toBeInTheDocument();
  });
});
