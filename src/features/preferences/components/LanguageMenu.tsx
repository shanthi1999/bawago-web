import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Globe2, X } from 'lucide-react';
import { useDismiss } from '@/shared/hooks';
import { findLocale, locales, useLocale, useSetLocale, useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { preferencesMessages } from '../i18n';
import { panelClass, panelMotion } from '../lib/styles';
import { Flag } from './Flag';

export const LanguageMenu = () => {
  const t = useTranslation(preferencesMessages).language;
  const locale = useLocale();
  const setLocale = useSetLocale();
  const current = findLocale(locale);
  const [open, setOpen] = useState(false);
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={t.trigger(current.name)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={cn(
          'inline-flex h-10 items-center gap-2 rounded-full bg-surface pl-2.5 pr-3 text-[13px] font-bold text-ink shadow-soft ring-1 ring-inset ring-line transition-all duration-200 hover:-translate-y-0.5 hover:ring-accent-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400',
          open && 'ring-accent-300',
        )}
      >
        <Flag locale={locale} className="h-[15px] w-[22px]" />
        {current.short}
        <ChevronDown
          className={cn('h-3.5 w-3.5 text-ink-subtle transition-transform', open && 'rotate-180')}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            {...panelMotion}
            className={cn(panelClass, 'w-[min(19rem,calc(100vw-2rem))] p-3')}
          >
            <div className="flex items-center justify-between px-1.5 pb-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-subtle">
                {t.title}
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.close}
                className="flex h-7 w-7 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-lavender hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <ul role="listbox" aria-label={t.title} className="space-y-1.5">
              {locales.map((option, index) => {
                const active = option.code === locale;
                return (
                  <motion.li
                    key={option.code}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index }}
                  >
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setLocale(option.code);
                        setOpen(false);
                      }}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl p-2.5 text-left ring-1 ring-inset transition-colors',
                        active
                          ? 'bg-accent-50 ring-accent-200'
                          : 'ring-transparent hover:bg-lavender',
                      )}
                    >
                      <Flag locale={option.code} className="h-6 w-9 rounded-md" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-ink">{option.name}</span>
                        <span className="block text-xs text-ink-muted">
                          {t.regions[option.code]}
                        </span>
                      </span>
                      {active && (
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-500 text-white">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                        </span>
                      )}
                    </button>
                  </motion.li>
                );
              })}
            </ul>

            <p className="mt-2 flex items-center justify-center gap-1.5 border-t border-line pt-2.5 text-[11px] font-medium text-ink-subtle">
              <Globe2 className="h-3.5 w-3.5" aria-hidden />
              {t.footer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
