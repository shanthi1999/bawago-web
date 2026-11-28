import type { AuthMessages } from './types';

export const en: AuthMessages = {
  seoTitle: 'Sign in',
  seoDescription:
    'Sign in to BawaGo with your mobile number. One trusted account for rides, parcels, baggage sharing, home-cooked meals, fresh harvests, stays and SafeVault payments.',
  page: {
    back: 'Back to Home',
    heading: 'People Have Capacity. People Have Needs. BawaGo Connects Them.',
    description:
      'One trusted account gives you seamless access to rides, parcels, baggage sharing, home-cooked meals, fresh harvests, stays, and SafeVault payments.',
    servicesLabel: 'One account, every service',
  },
  step: 'Step {current} of {total}',
  secure: 'Secure 256-bit encrypted authentication',
  modes: {
    login: {
      badge: 'Sign in',
      title: 'Sign In to BawaGo',
      subtitle: 'Enter your mobile number to receive a verification OTP.',
      submit: 'Request Login OTP',
    },
    reactivate: {
      badge: 'Reactivate',
      title: 'Reactivate Your Account',
      subtitle: 'Enter the mobile number linked to your account to receive a verification OTP.',
      submit: 'Request Reactivation OTP',
    },
  },
  switchMode: {
    login: { prompt: 'Account deactivated or inactive?', action: 'Reactivate account' },
    reactivate: { prompt: 'Account already active?', action: 'Back to sign in' },
  },
  phone: {
    label: 'Mobile Number',
    placeholder: 'Enter mobile number',
    countryCode: 'Country code',
    noCountryCode: 'No country code',
    tenDigit: '10-digit',
    required: 'Enter your mobile number.',
    invalid: 'Enter a valid mobile number ({digits} digits).',
  },
  otp: {
    title: 'Enter Verification Code',
    subtitle: 'We sent a 6-digit OTP to {phone}.',
    label: 'Verification code',
    incomplete: 'Enter the 6-digit code.',
    submit: 'Verify & Continue',
    resend: 'Resend OTP',
    resendIn: 'Resend OTP in {seconds}s',
    changeNumber: 'Change number',
  },
  done: {
    badge: 'Verified',
    title: "You're Verified",
    text: 'Your mobile number {phone} is verified. Get the BawaGo app to start booking, or head back to the homepage.',
    home: 'Back to Home',
  },
  errors: {
    generic: 'Something went wrong. Please try again.',
    invalidCode: 'That code is incorrect or has expired. Please try again.',
  },
};
