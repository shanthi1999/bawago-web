import { motion } from 'framer-motion';
import { Globe, MapPin, Network, Route, Users } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, inViewProps } from '@/shared/lib';
import { aboutMessages } from '../i18n';

const icons = [Globe, MapPin, Route, Network, Users];

export const NetworkStats = () => {
  const t = useTranslation(aboutMessages).network.stats;

  return (
    <motion.ul
      variants={fadeUp}
      {...inViewProps}
      className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 rounded-3xl bg-surface p-6 shadow-soft ring-1 ring-line sm:p-8 lg:grid-cols-5"
    >
      {t.map((stat, index) => {
        const Icon = icons[index] ?? Globe;
        return (
          <li key={stat.label} className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-600">
              <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-2xl font-semibold leading-none text-ink">
                {stat.value}
              </span>
              <span className="mt-1.5 block text-sm leading-snug text-ink-muted">{stat.label}</span>
            </span>
          </li>
        );
      })}
    </motion.ul>
  );
};
