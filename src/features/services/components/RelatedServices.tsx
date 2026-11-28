import { motion } from 'framer-motion';
import { paths, sectionIds } from '@/shared/config';
import { mountProps, stagger } from '@/shared/lib';
import { useTranslation } from '@/shared/i18n';
import { Section, SectionHeading } from '@/shared/ui';
import { useServices } from '../hooks/useServices';
import { servicesMessages } from '../i18n';
import { ServiceCard } from './ServiceCard';

interface RelatedServicesProps {
  currentSlug: string;
  limit?: number;
}

export const RelatedServices = ({ currentSlug, limit = 3 }: RelatedServicesProps) => {
  const { data } = useServices();
  const t = useTranslation(servicesMessages).detail;
  const related = (data ?? [])
    .filter((service) => service.slug !== currentSlug && service.status === 'live')
    .slice(0, limit);

  if (related.length === 0) return null;

  return (
    <Section tone="lavender">
      <SectionHeading
        eyebrow={t.relatedEyebrow}
        title={t.relatedTitle}
        link={{ label: t.allServices, to: `${paths.home}#${sectionIds.services}` }}
      />
      <motion.div variants={stagger()} {...mountProps} className="mt-12 grid gap-6 md:grid-cols-3">
        {related.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </motion.div>
    </Section>
  );
};
