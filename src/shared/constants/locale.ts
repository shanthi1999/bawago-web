export const SUPPORTED_LOCALES = ['en', 'id'] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const INTL_LOCALES: Record<SupportedLocale, string> = {
  en: 'en-GB',
  id: 'id-ID',
};

export const SUPPORTED_CURRENCIES = ['IDR', 'USD', 'SGD', 'MYR'] as const;

export type SupportedCurrency = (typeof SUPPORTED_CURRENCIES)[number];
