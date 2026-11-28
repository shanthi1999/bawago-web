import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { useColorMode } from '@/shared/theme';
import { preferencesMessages } from '../i18n';
import { controlClass } from '../lib/styles';

export const ModeToggle = () => {
  const t = useTranslation(preferencesMessages).mode;
  const { resolved, toggle } = useColorMode();
  const dark = resolved === 'dark';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? t.toLight : t.toDark}
      title={dark ? t.toLight : t.toDark}
      className={controlClass}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={resolved}
          initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
          transition={{ duration: 0.22 }}
          className="flex"
        >
          {dark ? (
            <Moon className="h-[18px] w-[18px] text-accent-400" aria-hidden />
          ) : (
            <Sun className="h-[18px] w-[18px] text-accent-500" aria-hidden />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};
