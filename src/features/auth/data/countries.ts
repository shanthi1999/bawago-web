import type { Country } from '../types/auth.types';

export const OTP_LENGTH = 6;
export const RESEND_AFTER_SECONDS = 30;
export const GLOBAL_COUNTRY_ID = 'ANY';

export const defaultCountry: Country = { id: 'IN', dialCode: '+91', minDigits: 10, maxDigits: 10 };

export const countries: readonly Country[] = [
  defaultCountry,
  { id: 'US', dialCode: '+1', minDigits: 10, maxDigits: 10 },
  { id: 'GB', dialCode: '+44', minDigits: 10, maxDigits: 10 },
  { id: 'AE', dialCode: '+971', minDigits: 9, maxDigits: 9 },
  { id: 'SG', dialCode: '+65', minDigits: 8, maxDigits: 8 },
  { id: 'MY', dialCode: '+60', minDigits: 9, maxDigits: 10 },
  { id: 'ID', dialCode: '+62', minDigits: 9, maxDigits: 12 },
  { id: 'SA', dialCode: '+966', minDigits: 9, maxDigits: 9 },
  { id: 'AU', dialCode: '+61', minDigits: 9, maxDigits: 9 },
  { id: 'NO', dialCode: '+47', minDigits: 8, maxDigits: 8 },
  { id: 'DE', dialCode: '+49', minDigits: 10, maxDigits: 11 },
  { id: 'FR', dialCode: '+33', minDigits: 9, maxDigits: 9 },
  { id: GLOBAL_COUNTRY_ID, dialCode: '', minDigits: 10, maxDigits: 10 },
];

export const findCountry = (id: string): Country =>
  countries.find((country) => country.id === id) ?? defaultCountry;

export const getCountryName = (id: string, intlLocale: string): string => {
  try {
    return new Intl.DisplayNames([intlLocale], { type: 'region' }).of(id) ?? id;
  } catch {
    return id;
  }
};
