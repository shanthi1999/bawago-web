import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { LoginCard } from './LoginCard';

describe('LoginCard', () => {
  it('validates the mobile number before requesting an OTP', async () => {
    const { user } = renderWithProviders(<LoginCard />);
    const submit = screen.getByRole('button', { name: /Request Login OTP/ });

    await user.click(submit);
    expect(screen.getByRole('alert')).toHaveTextContent('Enter your mobile number.');

    await user.type(screen.getByLabelText(/Mobile Number/), '12345');
    await user.click(submit);
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid mobile number (10 digits).');
  });

  it('only accepts digits in the mobile number field', async () => {
    const { user } = renderWithProviders(<LoginCard />);
    const input = screen.getByLabelText(/Mobile Number/);

    await user.type(input, '98a76-54');

    expect(input).toHaveValue('987654');
  });

  it('walks through OTP verification', async () => {
    const { user } = renderWithProviders(<LoginCard />);

    await user.type(screen.getByLabelText(/Mobile Number/), '9876543210');
    await user.click(screen.getByRole('button', { name: /Request Login OTP/ }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Enter Verification Code' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/\+91 •+210/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Resend OTP in \d+s/ })).toBeDisabled();

    await user.type(screen.getByLabelText('Verification code'), '123');
    await user.click(screen.getByRole('button', { name: /Verify & Continue/ }));
    expect(screen.getByRole('alert')).toHaveTextContent('Enter the 6-digit code.');

    await user.type(screen.getByLabelText('Verification code'), '456');
    await user.click(screen.getByRole('button', { name: /Verify & Continue/ }));

    expect(
      await screen.findByRole('heading', { level: 1, name: "You're Verified" }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/');
  });

  it('lets the user go back and change the number', async () => {
    const { user } = renderWithProviders(<LoginCard />);

    await user.type(screen.getByLabelText(/Mobile Number/), '9876543210');
    await user.click(screen.getByRole('button', { name: /Request Login OTP/ }));
    await screen.findByRole('heading', { level: 1, name: 'Enter Verification Code' });

    await user.click(screen.getByRole('button', { name: 'Change number' }));

    expect(
      screen.getByRole('heading', { level: 1, name: 'Sign In to BawaGo' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Mobile Number/)).toHaveValue('9876543210');
  });

  it('switches between sign in and account reactivation', async () => {
    const { user } = renderWithProviders(<LoginCard />);

    await user.click(screen.getByRole('button', { name: 'Reactivate account' }));
    expect(
      screen.getByRole('heading', { level: 1, name: 'Reactivate Your Account' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Request Reactivation OTP/ })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Back to sign in' }));
    expect(
      screen.getByRole('heading', { level: 1, name: 'Sign In to BawaGo' }),
    ).toBeInTheDocument();
  });

  it('renders in Bahasa Indonesia', () => {
    renderWithProviders(<LoginCard />, { locale: 'id' });

    expect(screen.getByRole('heading', { level: 1, name: 'Masuk ke BawaGo' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Minta OTP Masuk/ })).toBeInTheDocument();
  });
});
