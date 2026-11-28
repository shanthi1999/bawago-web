import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { locales, useLocale, useSetLocale, useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { palettes } from '@/shared/theme';
import { usePalette } from '../hooks/usePalette';
import { preferencesMessages } from '../i18n';
import { ColorStudio } from './ColorStudio';
import { Flag } from './Flag';
import { LanguageMenu } from './LanguageMenu';
import { ModeSwitcher } from './ModeSwitcher';
import { ModeToggle } from './ModeToggle';
import { PalettePopover } from './PalettePopover';
import { PaletteSwatch } from './PaletteSwatch';

export const PreferenceControls = () => (
  <>
    <LanguageMenu />
    <PalettePopover />
    <div className="hidden xl:block">
      <ModeToggle />
    </div>
  </>
);

export const MobilePreferences = () => {
  const t = useTranslation(preferencesMessages);
  const locale = useLocale();
  const setLocale = useSetLocale();
  const { paletteId, setPalette } = usePalette();
  const [studioOpen, setStudioOpen] = useState(false);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-surface p-1 ring-1 ring-inset ring-line">
        {locales.map((option) => (
          <button
            key={option.code}
            type="button"
            onClick={() => setLocale(option.code)}
            aria-pressed={option.code === locale}
            className={cn(
              'flex h-10 items-center justify-center gap-2 rounded-lg text-[13px] font-semibold transition-colors',
              option.code === locale
                ? 'bg-accent-500 text-white shadow-orange'
                : 'text-ink-muted hover:text-ink',
            )}
          >
            <Flag locale={option.code} className="h-[14px] w-5" />
            {option.name}
          </button>
        ))}
      </div>

      <ModeSwitcher />

      <div className="grid grid-cols-8 gap-2">
        {palettes.map((palette) => (
          <PaletteSwatch
            key={palette.id}
            palette={palette}
            selected={palette.id === paletteId}
            onSelect={setPalette}
            shape="dot"
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setStudioOpen(true)}
        className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-surface text-[13px] font-semibold text-accent-600 ring-1 ring-inset ring-accent-200 transition-colors hover:bg-accent-50"
      >
        <Sparkles className="h-4 w-4" aria-hidden />
        {t.palette.studio}
      </button>

      <ColorStudio open={studioOpen} onClose={() => setStudioOpen(false)} />
    </div>
  );
};
