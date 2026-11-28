import { env } from '@/shared/config';
import { INTL_LOCALES, SUPPORTED_LOCALES, type SupportedLocale } from '@/shared/constants';

export const locales = [
  { code: 'en', short: 'EN', name: 'English', region: 'Global / UK', htmlLang: 'en' },
  { code: 'id', short: 'ID', name: 'Bahasa Indonesia', region: 'Indonesia', htmlLang: 'id' },
] as const satisfies readonly LocaleInfo[];

export type Locale = SupportedLocale;

export interface LocaleInfo {
  code: Locale;
  short: string;
  name: string;
  region: string;
  htmlLang: string;
}

export const defaultLocale: Locale = env.defaultLocale;

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value);

export const findLocale = (code: Locale): LocaleInfo =>
  locales.find((locale) => locale.code === code) ?? locales[0];

export const toIntlLocale = (code: Locale) => INTL_LOCALES[code];

export const detectLocale = (
  preferred: readonly string[] = typeof navigator === 'undefined'
    ? []
    : (navigator.languages ?? [navigator.language]),
): Locale => {
  const match = preferred
    .map((tag) => tag.toLowerCase().split('-')[0])
    .find((code): code is Locale => isLocale(code));
  return match ?? defaultLocale;
};
