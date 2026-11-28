import type { Variants } from 'framer-motion';
import { EASE_OUT_EXPO, IN_VIEW_MARGIN } from '@/shared/constants';

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT_EXPO } },
};

export const stagger = (staggerChildren = 0.08): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren } },
});

export const mountProps = {
  initial: 'hidden',
  animate: 'visible',
} as const;

export const inViewProps = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, margin: IN_VIEW_MARGIN },
} as const;
