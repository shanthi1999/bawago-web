import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceConfig } from '@/features/services';
import { paths } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { Section, SectionHeading } from '@/shared/ui';
import { helpMessages } from '../i18n';

interface ServiceDirectoryProps {
  services: readonly ServiceConfig[];
}

export const ServiceDirectory = ({ services }: ServiceDirectoryProps) => {
  const t = useTranslation(helpMessages).directory;

  return (
    <Section>
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        align="center"
      />

      <motion.ul
        variants={stagger(0.04)}
        {...inViewProps}
        className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5"
      >
        {services.map((service) => {
          const Icon = service.icon;
          const href = service.href ?? paths.service(service.slug);

          return (
            <motion.li key={service.slug} variants={fadeUp} className="min-w-0">
              <Link
                to={href}
                className="group flex h-full flex-col rounded-2xl bg-surface p-5 ring-1 ring-line transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft hover:ring-accent-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${service.color}16`, color: service.color }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-500"
                    aria-hidden
                  />
                </div>

                <h3 className="mt-5 font-display text-[17px] font-semibold leading-snug text-ink">
                  {service.name}
                </h3>
                <p className="mt-1.5 text-sm leading-snug text-ink-muted">{service.tagline}</p>
                <span className="sr-only">{t.open}</span>
              </Link>
            </motion.li>
          );
        })}
      </motion.ul>
    </Section>
  );
};
