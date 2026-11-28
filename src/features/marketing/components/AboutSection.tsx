import { motion } from 'framer-motion';
import { Globe2, Quote } from 'lucide-react';
import { sectionIds } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { cn, fadeUp, inViewProps, stagger } from '@/shared/lib';
import { useAccentColor } from '@/shared/theme';
import { Section } from '@/shared/ui';
import { accentColor, valueColors, valueIcons, vmpIcons } from '../data/content';
import { marketingMessages } from '../i18n';
import { EASE_OUT_EXPO, IN_VIEW_MARGIN } from '@/shared/constants';

const pad = (index: number) => String(index + 1).padStart(2, '0');

const MessageCard = () => {
  const t = useTranslation(marketingMessages).about;

  return (
    <motion.figure
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: IN_VIEW_MARGIN }}
      transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
      className="group relative isolate flex min-h-[460px] flex-col justify-between overflow-hidden rounded-[2rem] p-6 shadow-lift sm:p-8 lg:min-h-full"
    >
      <img
        src="/images/community.jpg"
        alt={t.messageAlt}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
      />
      <span
        className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/60 to-brand-950/10"
        aria-hidden
      />

      <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-white/25 backdrop-blur-md">
        <Globe2 className="h-3.5 w-3.5" aria-hidden />
        {t.messageBadge}
      </span>

      <div>
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-500 text-white shadow-orange">
          <Quote className="h-5 w-5 fill-current" aria-hidden />
        </span>
        <blockquote className="mt-5 font-display text-[1.45rem] font-medium leading-snug text-white sm:text-[1.7rem]">
          {t.message}
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3 border-t border-white/15 pt-5 text-sm text-white/70">
          <span className="h-px w-8 bg-accent-400" aria-hidden />
          {t.messageCaption}
        </figcaption>
      </div>
    </motion.figure>
  );
};

const VisionList = () => {
  const t = useTranslation(marketingMessages).about;

  return (
    <div className="flex flex-col">
      <motion.div variants={fadeUp} {...inViewProps}>
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-500">
          {t.eyebrow}
        </p>
        <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.15] text-ink sm:text-[2.5rem]">
          {t.title}
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted sm:text-[17px]">
          {t.description}
        </p>
      </motion.div>

      <motion.ol
        variants={stagger(0.1)}
        {...inViewProps}
        className="mt-8 flex flex-1 flex-col gap-3"
      >
        {t.vmp.map(({ title, description }, index) => {
          const featured = index === 1;
          const Icon = vmpIcons[index] ?? Globe2;
          return (
            <motion.li
              key={index}
              variants={fadeUp}
              className={cn(
                'group relative flex flex-1 items-center gap-5 overflow-hidden rounded-3xl p-5 transition-all duration-300 sm:p-6',
                featured
                  ? 'bg-accent-500 text-white shadow-orange'
                  : 'bg-surface ring-1 ring-line hover:-translate-y-0.5 hover:shadow-card hover:ring-accent-200',
              )}
            >
              {featured && (
                <span
                  className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10"
                  aria-hidden
                />
              )}
              <span
                className={cn(
                  'relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-colors',
                  featured
                    ? 'bg-surface text-accent-500'
                    : 'bg-accent-50 text-accent-500 group-hover:bg-accent-500 group-hover:text-white',
                )}
              >
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <div className="relative min-w-0 flex-1">
                <p
                  className={cn(
                    'text-xs font-semibold uppercase tracking-[0.14em]',
                    featured ? 'text-white/80' : 'text-ink-subtle',
                  )}
                >
                  {title}
                </p>
                <p className="mt-1 font-display text-xl font-semibold leading-snug sm:text-[1.4rem]">
                  {description}
                </p>
              </div>
              <span
                className={cn(
                  'relative hidden font-display text-4xl font-semibold leading-none sm:block',
                  featured ? 'text-white/30' : 'text-line',
                )}
                aria-hidden
              >
                {pad(index)}
              </span>
            </motion.li>
          );
        })}
      </motion.ol>
    </div>
  );
};

const ValuesPanel = () => {
  const t = useTranslation(marketingMessages).about;
  const accent = useAccentColor();

  return (
    <div className="relative isolate mt-6 overflow-hidden rounded-[2rem] bg-brand-950 p-6 sm:p-8 lg:p-10">
      <span
        className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl"
        aria-hidden
      />
      <span
        className="absolute -bottom-28 right-0 -z-10 h-80 w-80 rounded-full bg-brand-600/40 blur-3xl"
        aria-hidden
      />

      <motion.div
        variants={fadeUp}
        {...inViewProps}
        className="flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-300">
            {t.valuesEyebrow}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-[1.9rem]">
            {t.valuesTitle}
          </h3>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/60">{t.valuesDescription}</p>
      </motion.div>

      <motion.ul
        variants={stagger(0.07)}
        {...inViewProps}
        className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
      >
        {t.values.map(({ title, description }, index) => {
          const Icon = valueIcons[index] ?? Globe2;
          const swatch = valueColors[index % valueColors.length] ?? accentColor;
          const color = swatch === accentColor ? accent : swatch;
          return (
            <motion.li
              key={index}
              variants={fadeUp}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-white/[0.06] p-5 ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.1] sm:last:col-span-2 lg:last:col-span-1"
            >
              <span
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: color }}
                aria-hidden
              />
              <div className="flex items-start justify-between">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: color, boxShadow: `0 12px 24px -12px ${color}` }}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden />
                </span>
                <span className="font-display text-sm font-semibold text-white/30">
                  {pad(index)}
                </span>
              </div>
              <h4 className="mt-6 font-sans text-base font-semibold leading-snug text-white">
                {title}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60">{description}</p>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
};

export const AboutSection = () => (
  <Section id={sectionIds.about} spacing="medium">
    <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
      <MessageCard />
      <VisionList />
    </div>
    <ValuesPanel />
  </Section>
);
