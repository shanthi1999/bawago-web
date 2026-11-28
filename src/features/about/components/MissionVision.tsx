import { motion } from 'framer-motion';
import { Eye, Target } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { Section } from '@/shared/ui';
import { aboutMessages } from '../i18n';

export const MissionVision = () => {
  const t = useTranslation(aboutMessages);

  const cards = [
    { ...t.mission, icon: Target, tone: 'bg-accent-50 text-accent-600', label: 'text-accent-600' },
    {
      ...t.vision,
      icon: Eye,
      tone: 'bg-emerald-500/10 text-emerald-600',
      label: 'text-emerald-600',
    },
  ];

  return (
    <Section>
      <motion.div
        variants={stagger(0.1)}
        {...inViewProps}
        className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2"
      >
        {cards.map(({ eyebrow, title, text, icon: Icon, tone, label }) => (
          <motion.article
            key={eyebrow}
            variants={fadeUp}
            className="rounded-3xl bg-surface p-8 shadow-soft ring-1 ring-line sm:p-10"
          >
            <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone}`}>
              <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden />
            </span>
            <p className={`mt-6 text-sm font-semibold uppercase tracking-[0.14em] ${label}`}>
              {eyebrow}
            </p>
            <h2 className="mt-2 text-[1.6rem] font-semibold leading-snug text-ink sm:text-[1.9rem]">
              {title}
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-muted">{text}</p>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
};
