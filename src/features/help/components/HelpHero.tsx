import { motion } from 'framer-motion';
import { Search, ShieldCheck } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, mountProps, stagger } from '@/shared/lib';
import { Container } from '@/shared/ui';
import { helpMessages } from '../i18n';

interface HelpHeroProps {
  query: string;
  onQueryChange: (value: string) => void;
}

export const HelpHero = ({ query, onQueryChange }: HelpHeroProps) => {
  const t = useTranslation(helpMessages);

  return (
    <section className="relative overflow-hidden bg-lavender pb-16 pt-[76px] lg:pb-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-40 left-1/2 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-accent-100/70 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-[320px] w-[320px] rounded-full bg-brand-100 blur-3xl" />
      </div>

      <Container className="relative pt-10 lg:pt-14">
        <motion.div variants={stagger()} {...mountProps} className="mx-auto max-w-3xl text-center">
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-accent-100 bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-600 backdrop-blur"
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
            {t.hero.badge}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-[2.4rem] font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-[3.4rem]"
          >
            {t.hero.title}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-muted"
          >
            {t.hero.description}
          </motion.p>

          <motion.div variants={fadeUp} className="mx-auto mt-9 max-w-2xl">
            <label className="relative block">
              <span className="sr-only">{t.hero.searchLabel}</span>
              <Search
                className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-subtle"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder={t.hero.searchPlaceholder}
                className="h-16 w-full rounded-2xl bg-surface pl-14 pr-5 text-[15px] text-ink shadow-lift ring-1 ring-line placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-accent-400"
              />
            </label>

            <div className="mt-5">
              <p className="text-center text-sm font-medium text-ink-subtle">
                {t.hero.popularLabel}
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {t.hero.popularTerms.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => onQueryChange(term)}
                    className="rounded-full bg-surface px-3.5 py-1.5 text-sm font-medium text-ink-muted ring-1 ring-line transition-colors hover:text-ink hover:ring-accent-300"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-14">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">
              {t.trust.title}
            </p>
            <ul className="mx-auto mt-5 grid max-w-4xl gap-4 md:grid-cols-3">
              {t.trust.items.map((item) => (
                <li
                  key={item.label}
                  className="rounded-2xl bg-surface/90 px-6 py-5 text-center shadow-soft ring-1 ring-line backdrop-blur"
                >
                  <p className="font-display text-3xl font-semibold text-ink">{item.value}</p>
                  <p className="mt-1 text-sm font-medium text-ink">{item.label}</p>
                  <p className="mt-0.5 text-sm text-ink-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};
