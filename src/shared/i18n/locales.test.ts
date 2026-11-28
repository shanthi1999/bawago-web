import { defaultLocale, detectLocale, findLocale, isLocale, toIntlLocale } from './locales';

describe('locales', () => {
  it('detects a supported browser language', () => {
    expect(detectLocale(['id-ID', 'en-US'])).toBe('id');
    expect(detectLocale(['fr-FR', 'en-US'])).toBe('en');
  });

  it('falls back to the configured default locale', () => {
    expect(detectLocale(['fr-FR', 'de-DE'])).toBe(defaultLocale);
    expect(detectLocale([])).toBe(defaultLocale);
  });

  it('guards locale codes', () => {
    expect(isLocale('id')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(isLocale(42)).toBe(false);
  });

  it('exposes locale metadata and Intl tags', () => {
    expect(findLocale('id')).toMatchObject({ short: 'ID', name: 'Bahasa Indonesia' });
    expect(toIntlLocale('id')).toBe('id-ID');
    expect(toIntlLocale('en')).toBe('en-GB');
  });
});
