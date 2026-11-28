import { useEffect, useRef, useSyncExternalStore } from 'react';
import { DARK_COLOR_SCHEME_QUERY } from '@/shared/constants';
import { applyTheme, prefersDark } from './applyTheme';
import type { ResolvedMode } from './color';
import { selectAccent, useThemeStore, type ColorMode } from './theme.store';

const subscribeToSystem = (onChange: () => void) => {
  if (typeof window.matchMedia !== 'function') return () => undefined;
  const media = window.matchMedia(DARK_COLOR_SCHEME_QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

const useSystemDark = () => useSyncExternalStore(subscribeToSystem, prefersDark, () => false);

export const resolveMode = (mode: ColorMode, systemDark: boolean): ResolvedMode =>
  mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;

export const useAccentColor = () => useThemeStore(selectAccent);

export const useColorMode = () => {
  const mode = useThemeStore((state) => state.mode);
  const setMode = useThemeStore((state) => state.setMode);
  const resolved = resolveMode(mode, useSystemDark());

  return {
    mode,
    resolved,
    setMode,
    toggle: () => setMode(resolved === 'dark' ? 'light' : 'dark'),
  };
};

export const useThemeSync = () => {
  const accent = useAccentColor();
  const { resolved } = useColorMode();
  const mounted = useRef(false);

  useEffect(() => {
    applyTheme(accent, resolved, mounted.current);
    mounted.current = true;
  }, [accent, resolved]);
};

export const applyStoredTheme = () => {
  const state = useThemeStore.getState();
  applyTheme(selectAccent(state), resolveMode(state.mode, prefersDark()));
};
