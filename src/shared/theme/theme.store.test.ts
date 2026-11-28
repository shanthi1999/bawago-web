import { DEFAULT_CUSTOM_ACCENT, STORAGE_KEYS } from '@/shared/constants';
import { defaultPalette, findPalette } from './palettes';
import { customPaletteId, selectAccent, selectPaletteName, useThemeStore } from './theme.store';

const state = () => useThemeStore.getState();

describe('useThemeStore', () => {
  it('starts from the environment defaults', () => {
    expect(state()).toMatchObject({
      paletteId: defaultPalette.id,
      customAccent: DEFAULT_CUSTOM_ACCENT,
      mode: 'light',
    });
  });

  it('switches to known palettes and ignores unknown ones', () => {
    state().setPalette('violet');
    expect(state().paletteId).toBe('violet');

    state().setPalette('does-not-exist');
    expect(state().paletteId).toBe(defaultPalette.id);
  });

  it('accepts valid custom accents and normalizes them', () => {
    state().setCustomAccent('0738D9');
    expect(state()).toMatchObject({ customAccent: '#0738d9', paletteId: customPaletteId });
  });

  it('rejects invalid custom accents', () => {
    state().setCustomAccent('not-a-color');
    expect(state()).toMatchObject({
      customAccent: DEFAULT_CUSTOM_ACCENT,
      paletteId: defaultPalette.id,
    });
  });

  it('persists palette and mode', () => {
    state().setPalette('ocean');
    state().setMode('dark');

    const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.theme) ?? '{}');
    expect(stored.state).toEqual({
      paletteId: 'ocean',
      customAccent: DEFAULT_CUSTOM_ACCENT,
      mode: 'dark',
    });
  });
});

describe('theme selectors', () => {
  it('resolves the accent for presets and custom colors', () => {
    expect(selectAccent({ paletteId: 'emerald', customAccent: '#123456' })).toBe(
      findPalette('emerald')?.accent,
    );
    expect(selectAccent({ paletteId: customPaletteId, customAccent: '#123456' })).toBe('#123456');
    expect(selectAccent({ paletteId: 'unknown', customAccent: '#123456' })).toBe(
      defaultPalette.accent,
    );
  });

  it('returns a palette name only for presets', () => {
    expect(selectPaletteName({ paletteId: 'teal', customAccent: '' })).toBe('Tropical Teal');
    expect(selectPaletteName({ paletteId: customPaletteId, customAccent: '' })).toBeNull();
  });
});
