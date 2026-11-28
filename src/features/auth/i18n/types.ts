import type { AuthPurpose } from '../types/auth.types';

export interface AuthMessages {
  seoTitle: string;
  seoDescription: string;
  page: {
    back: string;
    heading: string;
    description: string;
    servicesLabel: string;
  };
  step: string;
  secure: string;
  modes: Record<AuthPurpose, { badge: string; title: string; subtitle: string; submit: string }>;
  switchMode: Record<AuthPurpose, { prompt: string; action: string }>;
  phone: {
    label: string;
    placeholder: string;
    countryCode: string;
    noCountryCode: string;
    tenDigit: string;
    required: string;
    invalid: string;
  };
  otp: {
    title: string;
    subtitle: string;
    label: string;
    incomplete: string;
    submit: string;
    resend: string;
    resendIn: string;
    changeNumber: string;
  };
  done: {
    badge: string;
    title: string;
    text: string;
    home: string;
  };
  errors: {
    generic: string;
    invalidCode: string;
  };
}
