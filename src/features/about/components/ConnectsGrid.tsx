import { motion } from 'framer-motion';
import { Boxes, HeartHandshake, Route, Sparkles, Users } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { cn, fadeUp, inViewProps, stagger } from '@/shared/lib';
import { Section, SectionHeading } from '@/shared/ui';
import { aboutMessages } from '../i18n';

const icons = [Users, Route, Boxes, HeartHandshake, Sparkles];

export const ConnectsGrid = () => {
  const t = useTranslation(aboutMessages).connects;

  return (
    <Section tone="lavender">
      <SectionHeading
        eyebrow={t.badge}
        title={t.title}
        description={t.description}
        align="center"
      />

      <motion.ul
        variants={stagger(0.06)}
        {...inViewProps}
        className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        {t.items.map((name, index) => {
          const Icon = icons[index] ?? Sparkles;
          return (
            <motion.li
              key={name}
              variants={fadeUp}
              className={cn(
                'flex flex-col items-center rounded-3xl bg-surface px-5 py-8 text-center shadow-soft ring-1 ring-line',
                // Keeps the odd fifth card centred instead of orphaned on the two-column layout.
                index === t.items.length - 1 && 'sm:col-span-2 lg:col-span-1',
              )}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-50 text-accent-600">
                <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">{name}</h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">
                {t.element}
              </p>
            </motion.li>
          );
        })}
      </motion.ul>
    </Section>
  );
};
