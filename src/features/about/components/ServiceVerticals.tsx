import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Banknote, ShieldCheck, Zap } from 'lucide-react';
import type { ServiceConfig } from '@/features/services';
import { paths } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { ButtonLink, Section, SectionHeading } from '@/shared/ui';
import { aboutMessages } from '../i18n';

const WALLET_SLUG = 'wallet';
const chipIcons = [ShieldCheck, Zap, Banknote];

interface ServiceVerticalsProps {
  services: readonly ServiceConfig[];
}

export const ServiceVerticals = ({ services }: ServiceVerticalsProps) => {
  const t = useTranslation(aboutMessages).verticals;
  const verticals = services.filter((service) => service.slug !== WALLET_SLUG);

  return (
    <Section>
      <SectionHeading title={t.title} align="center" />

      <motion.ul
        variants={stagger(0.04)}
        {...inViewProps}
        className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {verticals.map((service) => {
          const Icon = service.icon;
          return (
            <motion.li key={service.slug} variants={fadeUp} className="min-w-0">
              <Link
                to={service.href ?? paths.service(service.slug)}
                className="group flex h-full items-center justify-between gap-4 rounded-2xl bg-surface p-5 ring-1 ring-line transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft hover:ring-accent-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-300"
              >
                <span className="min-w-0">
                  <span className="block font-display text-base font-semibold text-ink transition-colors group-hover:text-accent-600">
                    {service.name}
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-ink-muted">
                    {service.tagline}
                  </span>
                </span>
                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: `${service.color}16`, color: service.color }}
                >
                  <Icon className="h-7 w-7" strokeWidth={1.7} aria-hidden />
                </span>
              </Link>
            </motion.li>
          );
        })}
      </motion.ul>

      <motion.div
        variants={fadeUp}
        {...inViewProps}
        className="relative mt-8 overflow-hidden rounded-[2rem] bg-brand-950 p-8 text-white sm:p-10 lg:p-12"
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl"
          aria-hidden
        />
        <div className="relative max-w-3xl">
          <p className="inline-flex items-center rounded-full border border-accent-300/30 bg-accent-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-accent-300">
            {t.wallet.badge}
          </p>
          <h3 className="mt-4 font-display text-2xl font-semibold leading-tight sm:text-3xl">
            {t.wallet.title}
          </h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/70">{t.wallet.text}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {t.wallet.chips.map((chip, index) => {
              const Icon = chipIcons[index] ?? ShieldCheck;
              return (
                <li
                  key={chip}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold ring-1 ring-inset ring-white/15"
                >
                  <Icon className="h-3.5 w-3.5 text-accent-300" aria-hidden />
                  {chip}
                </li>
              );
            })}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink to={paths.wallet} size="md">
              {t.wallet.open}
            </ButtonLink>
            <ButtonLink
              to={paths.login}
              size="md"
              className="bg-white/10 text-white shadow-none ring-1 ring-inset ring-white/20 hover:bg-white/15 hover:ring-white/30"
              variant="ghost"
            >
              {t.wallet.balance}
            </ButtonLink>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};
