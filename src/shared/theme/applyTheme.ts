import { DARK_COLOR_SCHEME_QUERY, DARK_THEME_COLOR, THEME_TRANSITION_MS } from '@/shared/constants';
import { buildScale, shades, type ResolvedMode } from './color';

const transitionClass = 'theme-transition';
let transitionTimer: number | undefined;

export const prefersDark = () =>
  typeof window.matchMedia === 'function' && window.matchMedia(DARK_COLOR_SCHEME_QUERY).matches;

export const applyTheme = (accent: string, mode: ResolvedMode, animate = false) => {
  const root = document.documentElement;

  if (animate) {
    root.classList.add(transitionClass);
    window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(
      () => root.classList.remove(transitionClass),
      THEME_TRANSITION_MS,
    );
  }

  root.classList.toggle('dark', mode === 'dark');
  root.style.colorScheme = mode;

  const scale = buildScale(accent, mode);
  shades.forEach((shade) => root.style.setProperty(`--accent-${shade}`, scale[shade].join(' ')));

  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', mode === 'dark' ? DARK_THEME_COLOR : accent);
};
