import { motion, type Variants } from 'framer-motion';
import { BadgeCheck, Landmark, Mail, MapPin, PhoneCall } from 'lucide-react';
import { site } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { cn, inViewProps } from '@/shared/lib';
import { supportMessages } from '../i18n';
import { EASE_OUT_EXPO } from '@/shared/constants';

interface ComplaintInfoProps {
  className?: string;
}

const contactLinks = [
  {
    icon: PhoneCall,
    label: site.contact.phoneDisplay,
    href: site.contact.phoneHref,
    primary: true,
  },
  { icon: Mail, label: site.contact.email, href: `mailto:${site.contact.email}`, primary: false },
];

const ease = EASE_OUT_EXPO;

const panel: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease, staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const column: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const slideIn: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
};

export const ComplaintInfo = ({ className }: ComplaintInfoProps) => {
  const t = useTranslation(supportMessages).complaint;

  return (
    <motion.section
      aria-labelledby="complaint-heading"
      variants={panel}
      {...inViewProps}
      className={cn(
        'relative isolate overflow-hidden rounded-3xl bg-brand-950 p-6 text-white shadow-lift sm:p-8 lg:p-10',
        className,
      )}
    >
      <span
        className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-accent-500/25 blur-3xl motion-safe:animate-drift"
        aria-hidden
      />
      <span
        className="absolute -bottom-32 left-1/3 -z-10 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl motion-safe:animate-drift"
        style={{ animationDelay: '-6s', animationDirection: 'reverse' }}
        aria-hidden
      />
      <span
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px]"
        aria-hidden
      />

      <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr_auto] lg:items-center lg:gap-10">
        <motion.div variants={column}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="relative flex h-11 w-11">
              <span
                className="absolute inset-0 rounded-2xl bg-emerald-500 motion-safe:animate-pulse-ring"
                aria-hidden
              />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-[0_12px_24px_-10px_rgba(16,185,129,0.9)]">
                <BadgeCheck className="h-5 w-5" aria-hidden />
              </span>
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-300">
              {t.eyebrow}
            </p>
            <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300 ring-1 ring-inset ring-emerald-400/30">
              {t.badge}
            </span>
          </div>
          <h3
            id="complaint-heading"
            className="mt-5 font-display text-2xl font-semibold tracking-tight sm:text-[1.7rem]"
          >
            {site.legalName}
          </h3>
          <p className="mt-3 flex max-w-md gap-3 text-sm leading-relaxed text-white/65">
            <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden />
            {t.regulator}
          </p>
        </motion.div>

        <motion.address
          variants={column}
          className="not-italic lg:border-l lg:border-white/10 lg:pl-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
            {t.office}
          </p>
          <p className="mt-3 flex gap-3 text-sm leading-relaxed text-white/85">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-accent-300 motion-safe:animate-float"
              aria-hidden
            />
            <span>
              {site.address.office}
              <br />
              {site.address.street},
              <br />
              {site.address.city}, {site.address.country}
            </span>
          </p>
        </motion.address>

        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="flex flex-col gap-2.5 sm:flex-row lg:flex-col"
        >
          {contactLinks.map(({ icon: Icon, label, href, primary }) => (
            <motion.a
              key={label}
              href={href}
              variants={slideIn}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                'group/link relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-xl px-4 text-sm font-semibold transition-colors duration-200',
                primary
                  ? 'bg-surface text-ink hover:bg-accent-50'
                  : 'bg-white/10 text-white ring-1 ring-inset ring-white/15 hover:bg-white/15',
              )}
            >
              <span
                className={cn(
                  'pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] motion-safe:group-hover/link:animate-shine',
                  primary ? 'bg-accent-200/50' : 'bg-white/20',
                )}
                aria-hidden
              />
              <span
                className={cn(
                  'relative flex h-7 w-7 items-center justify-center rounded-lg transition-transform duration-300 group-hover/link:scale-110',
                  primary ? 'bg-accent-500 text-white' : 'bg-white/10 text-accent-300',
                )}
              >
                <Icon
                  className={cn(
                    'h-3.5 w-3.5',
                    primary
                      ? 'motion-safe:group-hover/link:animate-ring'
                      : 'motion-safe:group-hover/link:animate-tilt',
                  )}
                  aria-hidden
                />
              </span>
              <span className="relative">{label}</span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};
