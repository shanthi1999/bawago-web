import { motion } from 'framer-motion';
import { ChevronDown, Plus, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { serviceRegistry } from '@/features/services';
import { paths } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, mountProps, stagger } from '@/shared/lib';
import { ButtonLink, Container } from '@/shared/ui';
import { opportunitiesMessages } from '../i18n';

interface OpportunityHeroProps {
  query: string;
  onQueryChange: (value: string) => void;
  service: string;
  onServiceChange: (value: string) => void;
}

export const OpportunityHero = ({
  query,
  onQueryChange,
  service,
  onServiceChange,
}: OpportunityHeroProps) => {
  const t = useTranslation(opportunitiesMessages).hero;

  return (
    <section className="relative overflow-hidden bg-lavender pb-16 pt-[76px] lg:pb-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-accent-100/70 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-[340px] w-[340px] rounded-full bg-brand-100 blur-3xl" />
      </div>

      <Container className="relative pt-10 lg:pt-14">
        <motion.div variants={stagger()} {...mountProps} className="max-w-3xl">
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-100 bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-600 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {t.badge}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted ring-1 ring-line">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" aria-hidden />
              {t.escrow}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-[2.4rem] font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-[3.4rem]"
          >
            {t.title}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-muted"
          >
            {t.description}
          </motion.p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-10 max-w-4xl rounded-3xl bg-surface p-4 shadow-lift ring-1 ring-line sm:p-5"
        >
          <div className="grid gap-3 md:grid-cols-[1fr_16rem_auto]">
            <label className="relative block">
              <span className="sr-only">{t.searchLabel}</span>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder={t.searchPlaceholder}
                className="h-14 w-full rounded-2xl bg-lavender/60 pl-11 pr-4 text-[15px] text-ink placeholder:text-ink-subtle focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent-400"
              />
            </label>

            <label className="relative block">
              <span className="sr-only">{t.serviceLabel}</span>
              <select
                value={service}
                onChange={(event) => onServiceChange(event.target.value)}
                className="h-14 w-full appearance-none rounded-2xl bg-lavender/60 pl-4 pr-10 text-[15px] font-medium text-ink focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent-400"
              >
                <option value="all">{t.allServices}</option>
                {serviceRegistry.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                aria-hidden
              />
            </label>

            <ButtonLink to={paths.login} size="lg" className="h-14 whitespace-nowrap px-6">
              <Plus className="h-4 w-4" aria-hidden />
              {t.offer}
            </ButtonLink>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
