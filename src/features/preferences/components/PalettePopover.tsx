import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Palette, Sparkles } from 'lucide-react';
import { useDismiss } from '@/shared/hooks';
import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { palettes } from '@/shared/theme';
import { usePalette } from '../hooks/usePalette';
import { preferencesMessages } from '../i18n';
import { ColorStudio } from './ColorStudio';
import { controlClass, panelClass, panelMotion } from '../lib/styles';
import { ModeSwitcher } from './ModeSwitcher';
import { PaletteSwatch } from './PaletteSwatch';

export const PalettePopover = () => {
  const t = useTranslation(preferencesMessages).palette;
  const { paletteId, name, gradient, setPalette } = usePalette();
  const [open, setOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));

  const openStudio = () => {
    setOpen(false);
    setStudioOpen(true);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={t.trigger}
        aria-expanded={open}
        aria-haspopup="dialog"
        title={t.trigger}
        className={cn(controlClass, 'p-[3px]', open && 'ring-accent-300')}
      >
        <span
          className="flex h-full w-full items-center justify-center rounded-full text-white transition-transform duration-500 motion-safe:hover:rotate-[20deg]"
          style={{ backgroundImage: gradient }}
        >
          <Palette className="h-[17px] w-[17px] drop-shadow" aria-hidden />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            {...panelMotion}
            role="dialog"
            aria-label={t.title}
            className={cn(panelClass, 'w-[min(20.5rem,calc(100vw-2rem))]')}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-subtle">
                {t.title}
              </p>
              <motion.span
                key={name ?? t.custom}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex max-w-[60%] items-center gap-1.5 truncate rounded-full bg-accent-50 px-2.5 py-1 text-[11px] font-semibold text-accent-700 ring-1 ring-inset ring-accent-200"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent-500" />
                <span className="truncate">{name ?? t.custom}</span>
              </motion.span>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">{t.hint}</p>

            <motion.div
              className="mt-4 grid grid-cols-4 gap-3"
              initial="hidden"
              animate="visible"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.03 } } }}
            >
              {palettes.map((palette) => (
                <motion.div
                  key={palette.id}
                  variants={{
                    hidden: { opacity: 0, scale: 0.6 },
                    visible: { opacity: 1, scale: 1 },
                  }}
                >
                  <PaletteSwatch
                    palette={palette}
                    selected={palette.id === paletteId}
                    onSelect={setPalette}
                  />
                </motion.div>
              ))}
            </motion.div>

            <ModeSwitcher className="mt-4" />

            <button
              type="button"
              onClick={openStudio}
              className="group mt-3 flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-accent-600 transition-colors hover:bg-accent-50"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" aria-hidden />
                {t.studio}
              </span>
              <ChevronRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <ColorStudio open={studioOpen} onClose={() => setStudioOpen(false)} />
    </div>
  );
};
