import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { env } from '@/shared/config';
import { DEFAULT_CUSTOM_ACCENT, STORAGE_KEYS, type ColorMode } from '@/shared/constants';
import { normalizeHex } from './color';
import { defaultPalette, findPalette } from './palettes';

export type { ColorMode };

export const customPaletteId = 'custom';

interface ThemeState {
  paletteId: string;
  customAccent: string;
  mode: ColorMode;
  setPalette: (id: string) => void;
  setCustomAccent: (hex: string) => void;
  setMode: (mode: ColorMode) => void;
}

export const initialPaletteId = findPalette(env.defaultPalette)?.id ?? defaultPalette.id;

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      paletteId: initialPaletteId,
      customAccent: DEFAULT_CUSTOM_ACCENT,
      mode: env.defaultColorMode,
      setPalette: (id) => set({ paletteId: findPalette(id) ? id : defaultPalette.id }),
      setCustomAccent: (hex) => {
        const value = normalizeHex(hex);
        if (value) set({ customAccent: value, paletteId: customPaletteId });
      },
      setMode: (mode) => set({ mode }),
    }),
    {
      name: STORAGE_KEYS.theme,
      partialize: ({ paletteId, customAccent, mode }) => ({ paletteId, customAccent, mode }),
    },
  ),
);

type ThemeSnapshot = Pick<ThemeState, 'paletteId' | 'customAccent'>;

export const selectAccent = ({ paletteId, customAccent }: ThemeSnapshot) =>
  paletteId === customPaletteId
    ? customAccent
    : (findPalette(paletteId)?.accent ?? defaultPalette.accent);

export const selectPaletteName = ({ paletteId }: ThemeSnapshot) =>
  paletteId === customPaletteId ? null : (findPalette(paletteId)?.name ?? defaultPalette.name);
