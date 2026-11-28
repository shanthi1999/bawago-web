import type { ServiceConfig } from '@/features/services';
import { useTranslation } from '@/shared/i18n';
import { Section, SectionHeading } from '@/shared/ui';
import { aboutMessages } from '../i18n';
import { NetworkStats } from './NetworkStats';
import { ServiceKey } from './ServiceKey';
import { WorldMap } from './WorldMap';

interface NetworkSectionProps {
  services: readonly ServiceConfig[];
}

export const NetworkSection = ({ services }: NetworkSectionProps) => {
  const t = useTranslation(aboutMessages).network;

  return (
    <Section id="network">
      <SectionHeading title={t.title} description={t.description} align="center" />
      <ServiceKey services={services} />
      <WorldMap services={services} className="mt-8" />
      <NetworkStats />
    </Section>
  );
};
