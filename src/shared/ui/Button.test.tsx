import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { Button, ButtonLink } from './Button';

describe('Button', () => {
  it('defaults to type="button" and handles clicks', async () => {
    const onClick = vi.fn();
    const { user } = renderWithProviders(<Button onClick={onClick}>Book now</Button>);
    const button = screen.getByRole('button', { name: 'Book now' });

    expect(button).toHaveAttribute('type', 'button');
    await user.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('merges custom classes with variant styles', () => {
    renderWithProviders(
      <Button variant="outline" className="w-full">
        Partner
      </Button>,
    );
    expect(screen.getByRole('button', { name: 'Partner' })).toHaveClass('w-full');
  });
});

describe('ButtonLink', () => {
  it('renders a router link', () => {
    renderWithProviders(<ButtonLink to="/wallet">Open wallet</ButtonLink>);
    expect(screen.getByRole('link', { name: 'Open wallet' })).toHaveAttribute('href', '/wallet');
  });
});
