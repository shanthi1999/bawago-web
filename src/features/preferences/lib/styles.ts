import { EASE_OUT_EXPO } from '@/shared/constants';

export const controlClass =
  'relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink shadow-soft ring-1 ring-inset ring-line transition-all duration-200 hover:-translate-y-0.5 hover:ring-accent-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400';

export const panelClass =
  'absolute right-0 top-[calc(100%+12px)] z-50 origin-top-right rounded-2xl bg-surface p-4 shadow-lift ring-1 ring-line';

export const panelMotion = {
  initial: { opacity: 0, y: -8, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -6, scale: 0.98 },
  transition: { duration: 0.18, ease: EASE_OUT_EXPO },
} as const;

export const paletteGradient = (accent: string, secondary: string) =>
  `linear-gradient(135deg, ${accent} 0%, ${accent} 42%, ${secondary} 100%)`;
