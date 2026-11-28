import { act, renderHook } from '@testing-library/react';
import { STORAGE_KEYS } from '@/shared/constants';
import { useLocaleStore } from './i18n.store';
import { defineMessages, useLocaleSync, useTranslation } from './useTranslation';

const messages = defineMessages(
  { hello: 'Hello', greet: (name: string) => `Hi ${name}` },
  { hello: 'Halo', greet: (name: string) => `Hai ${name}` },
);

describe('useTranslation', () => {
  it('returns the dictionary for the active locale', () => {
    const { result } = renderHook(() => useTranslation(messages));

    expect(result.current.hello).toBe('Hello');
    expect(result.current.greet('Andi')).toBe('Hi Andi');

    act(() => useLocaleStore.getState().setLocale('id'));

    expect(result.current.hello).toBe('Halo');
    expect(result.current.greet('Andi')).toBe('Hai Andi');
  });

  it('persists the chosen locale', () => {
    act(() => useLocaleStore.getState().setLocale('id'));

    expect(localStorage.getItem(STORAGE_KEYS.locale)).toContain('"locale":"id"');
  });
});

describe('useLocaleSync', () => {
  it('keeps the html lang attribute in sync', () => {
    renderHook(() => useLocaleSync());
    expect(document.documentElement.lang).toBe('en');

    act(() => useLocaleStore.getState().setLocale('id'));

    expect(document.documentElement.lang).toBe('id');
  });
});
