import { useEffect, useId, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Moon, Palette, Sun, X } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { normalizeHex, palettes, useColorMode } from '@/shared/theme';
import { Dialog } from '@/shared/ui';
import { usePalette } from '../hooks/usePalette';
import { paletteGradient } from '../lib/styles';
import { preferencesMessages } from '../i18n';

const scaleSwatches = [
  'bg-accent-50',
  'bg-accent-100',
  'bg-accent-200',
  'bg-accent-300',
  'bg-accent-400',
  'bg-accent-500',
  'bg-accent-600',
  'bg-accent-700',
  'bg-accent-800',
  'bg-accent-900',
];

interface ColorStudioProps {
  open: boolean;
  onClose: () => void;
}

const Preview = () => {
  const t = useTranslation(preferencesMessages).studio;
  const { resolved, toggle } = useColorMode();
  const dark = resolved === 'dark';

  return (
    <div className="relative isolate overflow-hidden rounded-2xl bg-lavender p-5 ring-1 ring-inset ring-line">
      <span
        className="absolute -right-16 -top-16 -z-10 h-44 w-44 rounded-full bg-accent-500/25 blur-2xl"
        aria-hidden
      />
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-subtle">
        {t.preview}
      </p>

      <div className="mt-4 space-y-3">
        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="flex h-12 w-full items-center justify-center rounded-xl bg-accent-500 text-sm font-semibold text-white shadow-orange transition-colors hover:bg-accent-600"
        >
          {t.primary}
        </motion.button>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-3 py-1.5 text-xs font-semibold text-accent-700 ring-1 ring-inset ring-accent-200">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
            {t.pill}
          </span>
          <span className="inline-flex items-center rounded-full border border-accent-300 px-3 py-1.5 text-xs font-semibold text-accent-600">
            #BawaGo
          </span>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={dark}
          onClick={toggle}
          className="flex w-full items-center justify-between rounded-xl bg-surface px-4 py-3 text-sm font-semibold text-ink ring-1 ring-inset ring-line focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
        >
          <span className="flex items-center gap-2">
            {dark ? (
              <Moon className="h-4 w-4 text-accent-500" aria-hidden />
            ) : (
              <Sun className="h-4 w-4 text-accent-500" aria-hidden />
            )}
            {dark ? t.darkMode : t.lightMode}
          </span>
          <span
            className={cn(
              'flex h-6 w-11 items-center rounded-full p-0.5 transition-colors',
              dark ? 'justify-end bg-accent-500' : 'justify-start bg-ink/15',
            )}
          >
            <motion.span layout className="h-5 w-5 rounded-full bg-white shadow" />
          </span>
        </button>
      </div>

      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
        {t.scale}
      </p>
      <div className="mt-2 flex overflow-hidden rounded-lg ring-1 ring-inset ring-line">
        {scaleSwatches.map((swatch) => (
          <span key={swatch} className={cn('h-7 flex-1 transition-colors duration-300', swatch)} />
        ))}
      </div>
    </div>
  );
};

const CustomColor = () => {
  const t = useTranslation(preferencesMessages).studio;
  const { accent, setCustomAccent } = usePalette();
  const [draft, setDraft] = useState(accent.toUpperCase());
  const [invalid, setInvalid] = useState(false);
  const inputId = useId();

  useEffect(() => {
    setDraft(accent.toUpperCase());
    setInvalid(false);
  }, [accent]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = normalizeHex(draft);
    setInvalid(!value);
    if (value) setCustomAccent(value);
  };

  return (
    <form onSubmit={submit} className="mt-4">
      <label htmlFor={inputId} className="text-xs font-semibold text-ink-muted">
        {t.customLabel}
      </label>
      <div className="mt-2 flex items-center gap-2">
        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl shadow-soft ring-1 ring-inset ring-line">
          <span className="absolute inset-0" style={{ backgroundColor: accent }} />
          <input
            type="color"
            value={accent}
            onChange={(event) => setCustomAccent(event.target.value)}
            aria-label={t.customLabel}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </span>
        <div
          className={cn(
            'flex h-11 min-w-0 flex-1 items-center rounded-xl bg-surface pl-3 ring-1 ring-inset transition-shadow focus-within:ring-2',
            invalid ? 'ring-rose-400' : 'ring-line focus-within:ring-accent-400',
          )}
        >
          <span className="text-xs font-semibold text-ink-subtle">{t.hexLabel}</span>
          <input
            id={inputId}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            spellCheck={false}
            maxLength={7}
            aria-invalid={invalid}
            className="min-w-0 flex-1 bg-transparent px-2 font-mono text-sm font-semibold uppercase text-ink focus:outline-none"
          />
          <button
            type="submit"
            className="mr-1 h-9 rounded-lg bg-accent-500 px-3 text-xs font-semibold text-white transition-colors hover:bg-accent-600"
          >
            {t.apply}
          </button>
        </div>
      </div>
      {invalid && <p className="mt-1.5 text-xs font-medium text-rose-500">{t.invalidHex}</p>}
    </form>
  );
};

const PresetList = () => {
  const t = useTranslation(preferencesMessages).studio;
  const { paletteId, setPalette } = usePalette();

  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-subtle">
          {t.presetsTitle}
        </p>
        <span className="shrink-0 text-xs font-medium text-ink-muted">
          {t.presetsCount(palettes.length)}
        </span>
      </div>
      <ul className="mt-3 space-y-2">
        {palettes.map((palette) => {
          const active = palette.id === paletteId;
          return (
            <li key={palette.id}>
              <button
                type="button"
                onClick={() => setPalette(palette.id)}
                aria-pressed={active}
                className={cn(
                  'group flex w-full items-center gap-3 rounded-xl p-2.5 text-left ring-1 ring-inset transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400',
                  active
                    ? 'bg-accent-50 ring-accent-300'
                    : 'ring-line hover:-translate-y-0.5 hover:bg-lavender hover:shadow-soft',
                )}
              >
                <span
                  className="h-10 w-10 shrink-0 rounded-xl shadow-soft transition-transform duration-300 group-hover:rotate-6"
                  style={{ backgroundImage: paletteGradient(palette.accent, palette.secondary) }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-ink">
                    {palette.name}
                  </span>
                  <span className="block truncate text-xs text-ink-muted">
                    {palette.description}
                  </span>
                </span>
                <code className="hidden shrink-0 rounded-md bg-lavender px-2 py-1 font-mono text-[11px] font-semibold uppercase text-ink-muted ring-1 ring-inset ring-line sm:block">
                  {palette.accent}
                </code>
                <span
                  className={cn(
                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all',
                    active ? 'scale-100 bg-accent-500 text-white' : 'scale-0',
                  )}
                  aria-hidden
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export const ColorStudio = ({ open, onClose }: ColorStudioProps) => {
  const t = useTranslation(preferencesMessages);
  const { accent, name } = usePalette();
  const titleId = useId();

  return (
    <Dialog open={open} onClose={onClose} labelledBy={titleId} className="max-w-[880px]">
      <div className="flex items-start justify-between gap-4 border-b border-line p-5 sm:px-7">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-500 text-white shadow-orange">
            <Palette className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h2 id={titleId} className="font-display text-lg font-semibold text-ink">
              {t.studio.title}
            </h2>
            <p className="text-sm text-ink-muted">{t.studio.subtitle}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.studio.close}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-lavender hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="grid gap-6 p-5 sm:px-7 md:grid-cols-[1fr_1.15fr]">
        <div>
          <Preview />
          <CustomColor />
        </div>
        <PresetList />
      </div>

      <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface/95 px-5 py-4 backdrop-blur sm:px-7">
        <p className="flex min-w-0 items-center gap-2 text-sm text-ink-muted">
          <span
            className="h-4 w-4 shrink-0 rounded-full ring-2 ring-surface"
            style={{ backgroundColor: accent }}
          />
          {t.studio.selected}:{' '}
          <span className="truncate font-semibold text-ink">{name ?? t.palette.custom}</span>
          <code className="font-mono text-xs uppercase">({accent})</code>
        </p>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-accent-500 px-6 text-sm font-semibold text-white shadow-orange transition-all hover:-translate-y-0.5 hover:bg-accent-600 sm:w-auto"
        >
          <Check className="h-4 w-4" strokeWidth={2.6} aria-hidden />
          {t.studio.done}
        </button>
      </div>
    </Dialog>
  );
};
