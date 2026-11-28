import { motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import { serviceRegistry } from '@/features/services';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { Section, SectionHeading } from '@/shared/ui';
import { opportunitiesMessages } from '../i18n';
import type { Opportunity } from '../types/opportunity.types';
import { OpportunityCard } from './OpportunityCard';

interface OpportunityBoardProps {
  items: Opportunity[];
  onClear: () => void;
}

const servicesBySlug = new Map(serviceRegistry.map((service) => [service.slug, service]));

export const OpportunityBoard = ({ items, onClear }: OpportunityBoardProps) => {
  const t = useTranslation(opportunitiesMessages).board;

  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <p className="pb-1 text-sm font-medium text-ink-muted">{t.count(items.length)}</p>
      </div>

      {items.length > 0 ? (
        <motion.ul
          variants={stagger(0.06)}
          {...inViewProps}
          className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {items.map((item) => (
            <motion.li key={item.id} variants={fadeUp} className="min-w-0">
              <OpportunityCard item={item} service={servicesBySlug.get(item.service)} />
            </motion.li>
          ))}
        </motion.ul>
      ) : (
        <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-dashed border-line px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lavender text-ink-muted">
            <SearchX className="h-6 w-6" aria-hidden />
          </span>
          <p className="max-w-md text-ink-muted">{t.empty}</p>
          <button
            type="button"
            onClick={onClear}
            className="font-semibold text-accent-600 hover:text-accent-700"
          >
            {t.clear}
          </button>
        </div>
      )}
    </Section>
  );
};
