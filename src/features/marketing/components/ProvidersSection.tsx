import { motion } from 'framer-motion';
import { ArrowRight, WalletCards } from 'lucide-react';
import { isEnabled, sectionIds } from '@/shared/config';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { useTranslation } from '@/shared/i18n';
import { ButtonLink, Section, SectionHeading } from '@/shared/ui';
import { providerIcons } from '../data/content';
import { marketingMessages } from '../i18n';
import { IN_VIEW_MARGIN } from '@/shared/constants';

const bars = [40, 62, 48, 75, 90, 100, 70];

export const ProvidersSection = () => {
  const t = useTranslation(marketingMessages).providers;

  if (!isEnabled('providers')) return null;

  return (
    <Section id={sectionIds.providers} tone="cream" spacing="medium">
      <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
          <motion.ul
            variants={stagger(0.05)}
            {...inViewProps}
            className="mt-10 grid gap-3 sm:grid-cols-2"
          >
            {t.roles.map(({ title, description }, index) => {
              const Icon = providerIcons[index % providerIcons.length] ?? ArrowRight;
              return (
                <motion.li
                  key={index}
                  variants={fadeUp}
                  className="group flex items-start gap-4 rounded-2xl bg-surface p-4 transition-shadow hover:shadow-card"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-500 transition-colors group-hover:bg-accent-500 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-sans text-[15px] font-semibold tracking-normal text-ink">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-sm text-ink-muted">{description}</p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
          <ButtonLink to={`/#${sectionIds.download}`} size="lg" className="mt-10">
            {t.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </ButtonLink>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: IN_VIEW_MARGIN }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div
            className="arch absolute inset-0 translate-x-5 translate-y-5 bg-accent-500"
            aria-hidden
          />
          <img
            src="/images/chef.jpg"
            alt={t.imageAlt}
            loading="lazy"
            className="arch relative aspect-[4/5] w-full object-cover"
          />
          <div className="absolute -bottom-8 -left-4 w-64 rounded-2xl bg-surface p-5 shadow-lift sm:-left-10">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-ink-muted">{t.payouts}</p>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-500">
                <WalletCards className="h-3 w-3" aria-hidden />
                {t.wallet}
              </span>
            </div>
            <p className="mt-1 font-display text-2xl font-semibold text-ink">Rp 3.450.000</p>
            <div className="mt-4 flex h-16 items-end gap-1.5">
              {bars.map((value, index) => (
                <motion.span
                  key={index}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className={
                    value === 100 ? 'flex-1 rounded bg-accent-500' : 'flex-1 rounded bg-accent-100'
                  }
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
