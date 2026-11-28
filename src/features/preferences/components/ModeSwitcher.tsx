import { useId } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { useColorMode, type ColorMode } from '@/shared/theme';
import { preferencesMessages } from '../i18n';

const modes: { value: ColorMode; icon: typeof Sun }[] = [
  { value: 'light', icon: Sun },
  { value: 'dark', icon: Moon },
  { value: 'system', icon: Monitor },
];

export const ModeSwitcher = ({ className }: { className?: string }) => {
  const t = useTranslation(preferencesMessages).mode;
  const { mode, setMode } = useColorMode();
  const pillId = useId();

  return (
    <div
      role="radiogroup"
      aria-label={t.label}
      className={cn(
        'grid grid-cols-3 gap-1 rounded-xl bg-lavender p-1 ring-1 ring-inset ring-line',
        className,
      )}
    >
      {modes.map(({ value, icon: Icon }) => {
        const active = mode === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setMode(value)}
            className={cn(
              'relative flex h-9 items-center justify-center gap-1.5 rounded-lg text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400',
              active ? 'text-ink' : 'text-ink-muted hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                layoutId={pillId}
                className="absolute inset-0 rounded-lg bg-surface shadow-soft"
                transition={{ type: 'spring', stiffness: 480, damping: 34 }}
              />
            )}
            <Icon className={cn('relative h-4 w-4', active && 'text-accent-500')} aria-hidden />
            <span className="relative">{t.options[value]}</span>
          </button>
        );
      })}
    </div>
  );
};
