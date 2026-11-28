import { env } from '@/shared/config';
import { INTL_LOCALES } from '@/shared/constants';

const defaultIntlLocale = INTL_LOCALES[env.defaultLocale];

export const formatCurrency = (
  amount: number,
  currency: string = env.defaultCurrency,
  locale = currency === 'IDR' ? INTL_LOCALES.id : defaultIntlLocale,
) =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'IDR' ? 0 : 2,
  }).format(amount);

export const formatDate = (
  value: string | Date,
  options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' },
  locale = defaultIntlLocale,
) => new Intl.DateTimeFormat(locale, options).format(new Date(value));

export const formatCompactNumber = (value: number, locale = defaultIntlLocale) =>
  new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 }).format(value);
