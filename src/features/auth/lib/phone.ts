import type { Country } from '../types/auth.types';

export type PhoneError = 'required' | 'invalid';

export const digitsOnly = (value: string) => value.replace(/\D/g, '');

/** Digits of the number without a trunk prefix (the leading 0 people type locally). */
export const toNationalNumber = (country: Country, value: string) => {
  const digits = digitsOnly(value);
  return country.dialCode ? digits.replace(/^0+/, '') : digits;
};

export const validatePhone = (country: Country, value: string): PhoneError | null => {
  const national = toNationalNumber(country, value);
  if (!national) return 'required';
  return national.length >= country.minDigits && national.length <= country.maxDigits
    ? null
    : 'invalid';
};

export const toE164 = (country: Country, value: string) =>
  `${country.dialCode}${toNationalNumber(country, value)}`;

export const describeDigits = (country: Country) =>
  country.minDigits === country.maxDigits
    ? String(country.minDigits)
    : `${country.minDigits}–${country.maxDigits}`;

export const maskPhone = (country: Country, value: string) => {
  const national = toNationalNumber(country, value);
  const hidden = '•'.repeat(Math.max(national.length - 3, 0));
  return `${country.dialCode} ${hidden}${national.slice(-3)}`.trim();
};
