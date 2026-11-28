import { motion } from 'framer-motion';
import { Globe2, Leaf, Repeat, ShieldCheck, Users, WalletCards } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { Section, SectionHeading } from '@/shared/ui';
import { opportunitiesMessages } from '../i18n';

const icons = [Repeat, Leaf, WalletCards, Users, Globe2];

export const CorePrinciples = () => {
  const t = useTranslation(opportunitiesMessages);

  return (
    <Section tone="lavender">
      <SectionHeading
        eyebrow={t.principles.eyebrow}
        title={t.principles.title}
        description={t.principles.description}
      />

      <motion.ul
        variants={stagger(0.06)}
        {...inViewProps}
        className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        {t.principles.items.map((item, index) => {
          const Icon = icons[index % icons.length] ?? Globe2;
          return (
            <motion.li
              key={item.title}
              variants={fadeUp}
              className="rounded-3xl bg-surface p-6 shadow-soft ring-1 ring-line"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 text-accent-500">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.text}</p>
            </motion.li>
          );
        })}
      </motion.ul>

      <motion.div
        variants={fadeUp}
        {...inViewProps}
        className="mt-6 flex flex-col items-start gap-4 rounded-3xl bg-night p-6 text-white sm:flex-row sm:items-center sm:p-8"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
          <ShieldCheck className="h-6 w-6" aria-hidden />
        </span>
        <div>
          <p className="font-display text-xl font-semibold">{t.safevault.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-white/70">{t.safevault.text}</p>
        </div>
      </motion.div>
    </Section>
  );
};
