import { motion } from 'framer-motion';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { useTranslation } from '@/shared/i18n';
import { Section, SectionHeading } from '@/shared/ui';
import { servicesMessages } from '../i18n';
import type { ServiceConfig } from '../types/service.types';

interface HowItWorksProps {
  service: ServiceConfig;
}

export const HowItWorks = ({ service }: HowItWorksProps) => {
  const t = useTranslation(servicesMessages).detail;

  return (
    <Section id="how-it-works" tone="lavender">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="relative mx-auto w-full max-w-sm">
          <img
            src={service.image}
            alt=""
            loading="lazy"
            className="arch aspect-[4/5] w-full object-cover"
          />
          <div
            className="absolute -bottom-6 -right-6 hidden h-32 w-32 rounded-full border-[14px] border-accent-500/90 sm:block"
            aria-hidden
          />
        </div>

        <div>
          <SectionHeading eyebrow={t.howEyebrow} title={t.howTitle} />
          <motion.ol variants={stagger(0.12)} {...inViewProps} className="mt-10 space-y-4">
            {service.steps.map((step, index) => (
              <motion.li
                key={index}
                variants={fadeUp}
                className="flex gap-5 rounded-2xl bg-surface p-6 shadow-soft"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-500 font-display text-lg font-semibold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-ink-muted">{step.description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </Section>
  );
};
