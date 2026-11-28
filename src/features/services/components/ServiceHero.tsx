import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, ShieldCheck } from 'lucide-react';
import { paths, sectionIds } from '@/shared/config';
import { fadeUp, stagger } from '@/shared/lib';
import { useTranslation } from '@/shared/i18n';
import { ButtonLink, Container } from '@/shared/ui';
import { servicesMessages } from '../i18n';
import type { ServiceConfig } from '../types/service.types';
import { BookingBar } from './BookingBar';
import { EASE_OUT_EXPO } from '@/shared/constants';

interface ServiceHeroProps {
  service: ServiceConfig;
}

const SunRays = () => (
  <svg viewBox="0 0 120 60" className="h-14 w-28 text-accent-500" aria-hidden>
    {[-60, -30, 0, 30, 60].map((angle) => (
      <rect
        key={angle}
        x="57"
        y="4"
        width="6"
        height="34"
        rx="3"
        fill="currentColor"
        transform={`rotate(${angle} 60 56)`}
      />
    ))}
  </svg>
);

export const ServiceHero = ({ service }: ServiceHeroProps) => {
  const Icon = service.icon;
  const t = useTranslation(servicesMessages);

  return (
    <section className="relative bg-canvas pt-[76px]">
      <Container className="grid items-center gap-12 pb-24 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pb-32 lg:pt-14">
        <motion.div variants={stagger()} initial="hidden" animate="visible">
          <motion.nav
            variants={fadeUp}
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-sm text-ink-muted"
          >
            <Link to={paths.home} className="hover:text-ink">
              {t.detail.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <Link to={`${paths.home}#${sectionIds.services}`} className="hover:text-ink">
              {t.detail.services}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="font-medium text-ink">{service.shortName}</span>
          </motion.nav>

          <motion.div variants={fadeUp} className="mt-8 flex items-center gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium ring-1 ring-inset"
              style={{
                color: service.color,
                backgroundColor: `${service.color}10`,
                borderColor: service.color,
              }}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {service.name}
            </span>
            {service.status === 'coming-soon' && (
              <span className="rounded-full bg-amber-400/15 px-3 py-1.5 text-xs font-semibold text-amber-500">
                {t.tile.comingSoon}
              </span>
            )}
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-[2.5rem] font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-[3.6rem]"
          >
            {service.hero.title}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-lg text-[17px] leading-relaxed text-ink-muted"
          >
            {service.hero.description}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink to={paths.login} size="lg">
              {t.detail.join}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <ButtonLink to={`${paths.home}#${sectionIds.support}`} variant="secondary" size="lg">
              {t.detail.help}
            </ButtonLink>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE_OUT_EXPO }}
          className="relative mx-auto flex w-full max-w-md flex-col items-center"
        >
          <SunRays />
          <div className="relative w-full">
            <div
              className="arch absolute -right-4 top-6 h-full w-full"
              style={{ backgroundColor: `${service.color}1f` }}
              aria-hidden
            />
            <img
              src={service.image}
              alt={service.name}
              className="arch relative aspect-[4/5] w-full object-cover shadow-lift"
            />
            <div className="absolute -left-6 bottom-10 flex items-center gap-3 rounded-2xl bg-surface p-3 pr-5 shadow-lift">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                <ShieldCheck className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{t.detail.verified}</p>
                <p className="text-xs text-ink-muted">{t.detail.kyc}</p>
              </div>
            </div>
          </div>
          <div className="mt-6 h-3 w-3/4 rounded-[50%] border-2 border-accent-500/70" aria-hidden />
        </motion.div>
      </Container>

      <div className="relative bg-accent-500">
        <Container className="relative -top-10 pb-0">
          <BookingBar defaultService={service.slug} />
        </Container>
        <Container className="-mt-4 pb-8">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-medium text-white">
            {service.highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-surface" />
                {highlight}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
};
