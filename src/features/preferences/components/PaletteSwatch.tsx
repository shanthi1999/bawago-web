import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/shared/lib';
import type { ThemePalette } from '@/shared/theme';
import { paletteGradient } from '../lib/styles';

interface PaletteSwatchProps {
  palette: ThemePalette;
  selected: boolean;
  onSelect: (id: string) => void;
  shape?: 'tile' | 'dot';
}

export const PaletteSwatch = ({
  palette,
  selected,
  onSelect,
  shape = 'tile',
}: PaletteSwatchProps) => (
  <motion.button
    type="button"
    title={palette.name}
    aria-label={palette.name}
    aria-pressed={selected}
    onClick={() => onSelect(palette.id)}
    whileHover={{ scale: 1.07, y: -1 }}
    whileTap={{ scale: 0.94 }}
    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
    className={cn(
      'relative flex items-center justify-center shadow-soft ring-offset-2 ring-offset-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/60',
      shape === 'tile' ? 'aspect-square w-full rounded-xl' : 'aspect-square w-full rounded-full',
      selected && 'ring-2 ring-ink/70',
    )}
    style={{ backgroundImage: paletteGradient(palette.accent, palette.secondary) }}
  >
    <AnimatePresence>
      {selected && (
        <motion.span
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
          className={cn(
            'flex items-center justify-center rounded-full bg-white text-night shadow-md',
            shape === 'tile' ? 'h-6 w-6' : 'h-5 w-5',
          )}
        >
          <Check className={shape === 'tile' ? 'h-3.5 w-3.5' : 'h-3 w-3'} strokeWidth={3} />
        </motion.span>
      )}
    </AnimatePresence>
  </motion.button>
);
