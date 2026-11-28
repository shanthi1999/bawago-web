import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { useTranslation } from '@/shared/i18n';
import { Section, SectionHeading } from '@/shared/ui';
import { servicesMessages } from '../i18n';
import type { ServiceConfig } from '../types/service.types';

interface ServiceOfferingsProps {
  service: ServiceConfig;
}

export const ServiceOfferings = ({ service }: ServiceOfferingsProps) => {
  const t = useTranslation(servicesMessages).detail;

  return (
    <Section>
      <SectionHeading
        align="center"
        eyebrow={t.optionsEyebrow(service.shortName)}
        title={t.optionsTitle(service.shortName)}
        description={service.summary}
      />
      <motion.div variants={stagger()} {...inViewProps} className="mt-14 grid gap-6 md:grid-cols-3">
        {service.offerings.map((offering, index) => (
          <motion.div
            key={index}
            variants={fadeUp}
            className="group relative overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-card"
          >
            <span className="absolute right-6 top-6 font-display text-5xl font-semibold text-line transition-colors group-hover:text-accent-100">
              0{index + 1}
            </span>
            <span
              className="flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{ backgroundColor: `${service.color}14`, color: service.color }}
            >
              <offering.icon className="h-7 w-7" strokeWidth={1.8} aria-hidden />
            </span>
            <h3 className="mt-8 text-xl font-semibold text-ink">{offering.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-muted">{offering.description}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-500">
              {t.learnMore}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </span>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};
