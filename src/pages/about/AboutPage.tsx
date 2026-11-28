import { useMemo } from 'react';
import {
  AboutHero,
  aboutMessages,
  ConnectsGrid,
  GuidingPrinciples,
  MissionVision,
  NetworkSection,
  ServiceVerticals,
} from '@/features/about';
import { localizeService, serviceRegistry } from '@/features/services';
import { SupportChannels } from '@/features/support';
import { paths } from '@/shared/config';
import { useLocale, useTranslation } from '@/shared/i18n';
import { Seo } from '@/shared/ui';

const AboutPage = () => {
  const t = useTranslation(aboutMessages);
  const locale = useLocale();

  const services = useMemo(
    () => serviceRegistry.map((service) => localizeService(service, locale)),
    [locale],
  );

  return (
    <>
      <Seo title={t.seoTitle} description={t.seoDescription} path={paths.about} />
      <AboutHero />
      <MissionVision />
      <ConnectsGrid />
      <NetworkSection services={services} />
      <GuidingPrinciples />
      <ServiceVerticals services={services} />
      <SupportChannels />
    </>
  );
};

export default AboutPage;
