import { motion } from 'framer-motion';
import { Accessibility, Globe, Leaf, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { Section, SectionHeading } from '@/shared/ui';
import { aboutMessages } from '../i18n';

const icons = [ShieldCheck, Users, TrendingUp, Leaf, Accessibility, Globe];

export const GuidingPrinciples = () => {
  const t = useTranslation(aboutMessages).principles;

  return (
    <Section id="principles" tone="lavender">
      <SectionHeading
        eyebrow={t.badge}
        title={t.title}
        description={t.description}
        align="center"
      />

      <motion.ul
        variants={stagger(0.06)}
        {...inViewProps}
        className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {t.items.map((item, index) => {
          const Icon = icons[index] ?? ShieldCheck;
          return (
            <motion.li
              key={item.title}
              variants={fadeUp}
              className="rounded-3xl bg-surface p-7 shadow-soft ring-1 ring-line"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-50 text-accent-600">
                <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{item.text}</p>
            </motion.li>
          );
        })}
      </motion.ul>
    </Section>
  );
};
