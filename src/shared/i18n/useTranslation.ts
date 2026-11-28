import { useEffect } from 'react';
import { useLocaleStore } from './i18n.store';
import { findLocale, type Locale } from './locales';

export type Dictionary<T> = Record<Locale, T>;

export const defineMessages = <T>(en: T, id: T): Dictionary<T> => ({ en, id });

export const useLocale = () => useLocaleStore((state) => state.locale);

export const useSetLocale = () => useLocaleStore((state) => state.setLocale);

export const useTranslation = <T>(dictionary: Dictionary<T>): T => dictionary[useLocale()];

export const useLocaleSync = () => {
  const locale = useLocale();

  useEffect(() => {
    document.documentElement.lang = findLocale(locale).htmlLang;
  }, [locale]);
};
