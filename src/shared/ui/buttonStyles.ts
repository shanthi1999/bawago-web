import { cn } from '@/shared/lib';

export type ButtonVariant =
  'primary' | 'outline' | 'blue' | 'dark' | 'secondary' | 'ghost' | 'white' | 'glass';
export type ButtonSize = 'sm' | 'md' | 'lg';

const base =
  'group/btn inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-accent-500 text-white shadow-orange hover:bg-accent-600 hover:-translate-y-0.5',
  outline: 'bg-surface text-accent-600 ring-1 ring-inset ring-accent-300 hover:bg-accent-50',
  blue: 'bg-brand-600 text-white hover:bg-brand-700',
  dark: 'bg-night text-white hover:bg-night/90',
  secondary: 'bg-surface text-ink ring-1 ring-inset ring-line hover:ring-ink/20',
  ghost: 'text-ink-muted hover:bg-ink/5 hover:text-ink',
  white: 'bg-surface text-ink hover:bg-surface/90',
  glass: 'bg-white/10 text-white ring-1 ring-inset ring-white/25 hover:bg-white/20',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-[13px]',
  md: 'h-11 px-6 text-sm',
  lg: 'h-[52px] px-8 text-[15px]',
};

export interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const buttonStyles = ({ variant = 'primary', size = 'md' }: ButtonStyleProps = {}) =>
  cn(base, variants[variant], sizes[size]);
