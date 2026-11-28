export const COLOR_MODES = ['light', 'dark', 'system'] as const;

export type ColorMode = (typeof COLOR_MODES)[number];

export const THEME_TRANSITION_MS = 450;

export const DARK_THEME_COLOR = '#090c16';

export const DEFAULT_CUSTOM_ACCENT = '#14b8a6';

export const DARK_COLOR_SCHEME_QUERY = '(prefers-color-scheme: dark)';
