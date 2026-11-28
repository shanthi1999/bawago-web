import { sectionIds } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { Section, SectionHeading } from '@/shared/ui';
import { servicesMessages } from '../i18n';
import { CategoryGrid } from './CategoryGrid';

export const ServicesSection = () => {
  const t = useTranslation(servicesMessages).section;

  return (
    <Section id={sectionIds.services} spacing="medium">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        link={{ label: t.partner, to: `/#${sectionIds.providers}` }}
      />
      <div className="mt-12">
        <CategoryGrid />
      </div>
    </Section>
  );
};
