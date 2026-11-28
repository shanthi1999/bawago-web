import { useMemo, useState } from 'react';
import {
  CorePrinciples,
  filterOpportunities,
  OpportunityBoard,
  OpportunityHero,
  opportunities,
  opportunitiesMessages,
} from '@/features/opportunities';
import { SupportChannels } from '@/features/support';
import { paths } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { Seo } from '@/shared/ui';

const OpportunitiesPage = () => {
  const t = useTranslation(opportunitiesMessages);
  const [query, setQuery] = useState('');
  const [service, setService] = useState('all');

  const results = useMemo(
    () => filterOpportunities(opportunities, { query, service }),
    [query, service],
  );

  return (
    <>
      <Seo title={t.seoTitle} description={t.seoDescription} path={paths.opportunities} />
      <OpportunityHero
        query={query}
        onQueryChange={setQuery}
        service={service}
        onServiceChange={setService}
      />
      <OpportunityBoard
        items={results}
        onClear={() => {
          setQuery('');
          setService('all');
        }}
      />
      <CorePrinciples />
      <SupportChannels />
    </>
  );
};

export default OpportunitiesPage;
