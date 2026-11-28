import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/lib';

type Tone = 'brand' | 'accent' | 'neutral' | 'success' | 'glass';

const tones: Record<Tone, string> = {
  brand: 'bg-brand-50 text-brand-700 ring-brand-200',
  accent: 'bg-accent-50 text-accent-700 ring-accent-200',
  neutral: 'bg-lavender text-ink-muted ring-line',
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  glass: 'bg-white/10 text-white ring-white/20 backdrop-blur',
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

export const Badge = ({ tone = 'brand', className, ...props }: BadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset',
      tones[tone],
      className,
    )}
    {...props}
  />
);
