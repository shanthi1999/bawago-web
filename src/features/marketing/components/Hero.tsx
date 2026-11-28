import { motion } from 'framer-motion';
import {
  ArrowRight,
  Globe2,
  Headphones,
  LayoutGrid,
  Navigation,
  ShieldCheck,
  WalletCards,
} from 'lucide-react';
import { BookingBar, serviceRegistry } from '@/features/services';
import { paths, sectionIds } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { ButtonLink, Container } from '@/shared/ui';
import { marketingMessages } from '../i18n';
import { EASE_OUT_EXPO } from '@/shared/constants';

const heroStats = [
  { icon: LayoutGrid, value: String(serviceRegistry.length), key: 'services' },
  { icon: WalletCards, value: '1', key: 'wallet' },
  { icon: Headphones, value: '24/7', key: 'care' },
] as const;

const ease = EASE_OUT_EXPO;

const SunRays = () => (
  <svg viewBox="0 0 120 60" className="h-12 w-24 text-accent-500" aria-hidden>
    {[-60, -30, 0, 30, 60].map((angle) => (
      <rect
        key={angle}
        x="57"
        y="4"
        width="6"
        height="32"
        rx="3"
        fill="currentColor"
        transform={`rotate(${angle} 60 56)`}
      />
    ))}
  </svg>
);

const ArchCollage = () => {
  const t = useTranslation(marketingMessages).hero;

  return (
    <div className="relative mx-auto flex h-[440px] w-full max-w-[520px] items-end justify-center gap-4 sm:h-[520px]">
      <motion.img
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease }}
        src="/images/cook-woman.jpg"
        alt={t.collage.cook}
        className="arch mb-16 hidden h-[230px] w-[130px] object-cover shadow-card sm:block lg:hidden xl:block"
      />
      <div className="relative flex flex-col items-center">
        <SunRays />
        <motion.img
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          src="/images/rider.jpg"
          alt={t.collage.rider}
          className="arch h-[340px] w-[220px] object-cover shadow-lift sm:h-[400px] sm:w-[240px]"
        />
        <div
          className="mt-4 h-3 w-[280px] rounded-[50%] border-2 border-accent-500/70"
          aria-hidden
        />
      </div>
      <motion.img
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease }}
        src="/images/traveler.jpg"
        alt={t.collage.traveller}
        className="arch mb-24 hidden h-[200px] w-[130px] object-cover shadow-card sm:block lg:hidden xl:block"
      />

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.8, ease }}
        className="absolute left-0 top-20 flex items-center gap-3 rounded-2xl bg-surface p-3 pr-5 shadow-lift sm:-left-4"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500 text-white">
          <Navigation className="h-[18px] w-[18px]" aria-hidden />
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">{t.driverArriving}</p>
          <p className="text-xs text-ink-muted">{t.driverMeta}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1, ease }}
        className="absolute bottom-24 right-0 flex items-center gap-2.5 rounded-full bg-surface py-2 pl-2 pr-5 shadow-lift sm:-right-2"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white">
          <ShieldCheck className="h-4 w-4" aria-hidden />
        </span>
        <p className="text-sm font-semibold text-ink">{t.kyc}</p>
      </motion.div>
    </div>
  );
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const Swoosh = () => (
  <svg
    viewBox="0 0 300 20"
    preserveAspectRatio="none"
    className="absolute -bottom-[0.12em] left-0 h-[0.22em] w-full text-accent-300"
    aria-hidden
  >
    <path
      d="M4 15 C 70 4, 160 2, 296 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="7"
      strokeLinecap="round"
    />
  </svg>
);

export const Hero = () => {
  const t = useTranslation(marketingMessages).hero;

  return (
    <section className="relative bg-lavender pt-[76px]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent-100/70 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full bg-brand-100 blur-3xl" />
      </div>

      <Container className="relative grid items-center gap-12 pb-20 pt-6 lg:grid-cols-[1.1fr_1fr] lg:pb-24 lg:pt-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          className="min-w-0"
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2.5 rounded-full border border-accent-100 bg-surface/80 py-1 pl-1 pr-4 text-[13px] font-medium text-ink-muted backdrop-blur"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-500 text-white">
              <Globe2 className="h-4 w-4" aria-hidden />
            </span>
            {t.badge}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-7 text-[2.6rem] font-semibold leading-[1.12] text-ink sm:text-[3.4rem] lg:text-[3.6rem] xl:text-[3.9rem]"
          >
            {t.titleStart}{' '}
            <img
              src="/images/rider.jpg"
              alt=""
              aria-hidden
              className="inline-block h-[0.82em] w-[1.75em] -translate-y-[0.06em] rounded-full object-cover align-middle shadow-card ring-4 ring-surface"
            />{' '}
            {t.titleMiddle}{' '}
            <span className="relative inline-block whitespace-nowrap text-accent-500">
              {t.titleAccent}
              <Swoosh />
            </span>
            <span className="mt-4 block text-[0.5em] font-medium leading-tight text-ink-muted">
              {t.subtitle}
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-ink-muted"
          >
            {t.pillars}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink
              to={paths.login}
              size="lg"
              className="group relative isolate bg-gradient-to-r from-accent-500 to-accent-400 px-9 font-semibold hover:shadow-[0_18px_40px_-12px_rgb(var(--accent-500)/0.75)] hover:brightness-110"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
              >
                <span className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent motion-safe:animate-sheen" />
              </span>
              <span className="relative">{t.join}</span>
              <ArrowRight className="relative h-4 w-4 motion-safe:animate-nudge" aria-hidden />
            </ButtonLink>
            <ButtonLink to={`${paths.home}#${sectionIds.services}`} variant="secondary" size="lg">
              {t.explore}
            </ButtonLink>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-10 grid max-w-[36rem] grid-cols-3 divide-x divide-line rounded-2xl bg-surface/80 shadow-soft ring-1 ring-line backdrop-blur"
          >
            {heroStats.map(({ icon: Icon, value, key }) => (
              <div
                key={key}
                className="flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-500">
                  <Icon className="h-[18px] w-[18px]" aria-hidden />
                </span>
                <div className="flex min-w-0 flex-col-reverse">
                  <dt className="mt-1 text-xs leading-snug text-ink-muted sm:whitespace-nowrap">
                    {t.stats[key]}
                  </dt>
                  <dd className="font-display text-2xl font-semibold leading-none text-ink">
                    {value}
                  </dd>
                </div>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <ArchCollage />
      </Container>

      <Container className="relative z-10 -mb-[52px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease }}
        >
          <BookingBar />
        </motion.div>
      </Container>

      <div className="relative bg-accent-500 pt-[52px]">
        <div className="flex overflow-hidden py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
            {[...serviceRegistry, ...serviceRegistry].map((service, index) => {
              const Icon = service.icon;
              return (
                <span
                  key={`${service.slug}-${index}`}
                  aria-hidden={index >= serviceRegistry.length}
                  className="flex items-center gap-2 whitespace-nowrap font-display text-[15px] font-medium text-white"
                >
                  <Icon className="h-4 w-4 text-white/80" aria-hidden />
                  {service.name}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
