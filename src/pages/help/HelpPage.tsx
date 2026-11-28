import { useMemo, useState } from 'react';
import { localizeService, serviceRegistry } from '@/features/services';
import {
  buildFaqItems,
  FaqPanel,
  HelpAssistance,
  HelpHero,
  helpMessages,
  ServiceDirectory,
} from '@/features/help';
import { paths } from '@/shared/config';
import { useLocale, useTranslation } from '@/shared/i18n';
import { Seo } from '@/shared/ui';

const HelpPage = () => {
  const t = useTranslation(helpMessages);
  const locale = useLocale();
  const [query, setQuery] = useState('');

  const services = useMemo(
    () => serviceRegistry.map((service) => localizeService(service, locale)),
    [locale],
  );

  const faqItems = useMemo(
    () =>
      buildFaqItems(services, {
        question: t.faq.generalQuestion,
        answer: t.faq.generalAnswer,
      }),
    [services, t.faq.generalQuestion, t.faq.generalAnswer],
  );

  return (
    <>
      <Seo title={t.seoTitle} description={t.seoDescription} path={paths.help} />
      <HelpHero query={query} onQueryChange={setQuery} />
      <ServiceDirectory services={services} />
      <FaqPanel
        items={faqItems}
        services={services}
        query={query}
        onClearQuery={() => setQuery('')}
      />
      <HelpAssistance />
    </>
  );
};

export default HelpPage;
