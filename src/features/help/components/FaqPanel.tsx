import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import type { ServiceConfig } from '@/features/services';
import { useTranslation } from '@/shared/i18n';
import { cn, fadeUp, inViewProps } from '@/shared/lib';
import { Section, SectionHeading } from '@/shared/ui';
import { GENERAL_CATEGORY, filterFaqs } from '../lib/faq';
import { helpMessages } from '../i18n';
import type { FaqItem } from '../types/help.types';

interface FaqPanelProps {
  items: readonly FaqItem[];
  services: readonly ServiceConfig[];
  query: string;
  onClearQuery: () => void;
}

const ALL = 'all';

export const FaqPanel = ({ items, services, query, onClearQuery }: FaqPanelProps) => {
  const t = useTranslation(helpMessages).faq;
  const [category, setCategory] = useState(ALL);
  const [openId, setOpenId] = useState<string | null>(null);

  const labelFor = useMemo(() => {
    const map = new Map<string, string>([[GENERAL_CATEGORY, t.general]]);
    services.forEach((service) => map.set(service.slug, service.shortName));
    return (value: string) => map.get(value) ?? value;
  }, [services, t.general]);

  // Counts reflect the search query so the sidebar tells the user where matches live.
  const searchMatches = useMemo(() => filterFaqs(items, { query, category: ALL }), [items, query]);

  const results = useMemo(
    () =>
      category === ALL ? searchMatches : searchMatches.filter((item) => item.category === category),
    [searchMatches, category],
  );

  const categories = useMemo(
    () => [
      { value: ALL, label: t.all, count: searchMatches.length },
      {
        value: GENERAL_CATEGORY,
        label: t.general,
        count: countFor(searchMatches, GENERAL_CATEGORY),
      },
      ...services.map((service) => ({
        value: service.slug,
        label: service.shortName,
        count: countFor(searchMatches, service.slug),
      })),
    ],
    [searchMatches, services, t.all, t.general],
  );

  const selectCategory = (value: string) => {
    setCategory(value);
    setOpenId(null);
  };

  return (
    <Section tone="lavender">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        align="center"
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
        <nav aria-label={t.title} className="lg:sticky lg:top-28 lg:self-start">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
            {categories.map((item) => {
              const active = category === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(item.value)}
                  className={cn(
                    'flex shrink-0 items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all lg:w-full lg:py-3 lg:text-[15px]',
                    active
                      ? 'bg-night text-white shadow-soft'
                      : 'bg-surface text-ink-muted ring-1 ring-line hover:text-ink hover:ring-ink/15',
                    !active && item.count === 0 && 'opacity-50',
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums',
                      active ? 'bg-white/15 text-white' : 'bg-lavender text-ink-subtle',
                    )}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        <motion.div variants={fadeUp} {...inViewProps} className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <p className="text-[15px] font-semibold text-ink">
              {category === ALL ? t.all : labelFor(category)}
              <span className="ml-2 font-normal text-ink-subtle">· {t.count(results.length)}</span>
            </p>
            {query && results.length > 0 && (
              <button
                type="button"
                onClick={onClearQuery}
                className="text-sm font-semibold text-accent-600 hover:text-accent-700"
              >
                {t.clear}
              </button>
            )}
          </div>

          {results.length === 0 && (
            <div className="mt-6 rounded-2xl border border-dashed border-line bg-surface px-6 py-14 text-center">
              <p className="text-ink-muted">{t.empty}</p>
              {query && (
                <button
                  type="button"
                  onClick={onClearQuery}
                  className="mt-4 font-semibold text-accent-600 hover:text-accent-700"
                >
                  {t.clear}
                </button>
              )}
            </div>
          )}

          <ul className="mt-6 space-y-3">
            {results.map((item) => {
              const open = openId === item.id;
              const panelId = `help-faq-${item.id}`;
              return (
                <li
                  key={item.id}
                  className={cn(
                    'rounded-2xl bg-surface ring-1 transition-all duration-300',
                    open ? 'shadow-soft ring-accent-200' : 'ring-line hover:ring-ink/15',
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="min-w-0">
                      {category === ALL && (
                        <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-600">
                          {labelFor(item.category)}
                        </span>
                      )}
                      <span className="block text-[16px] font-medium leading-snug text-ink sm:text-[17px]">
                        {item.question}
                      </span>
                    </span>
                    <span
                      className={cn(
                        'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors',
                        open ? 'bg-accent-500 text-white' : 'bg-lavender text-ink',
                      )}
                      aria-hidden
                    >
                      {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-6 leading-relaxed text-ink-muted sm:px-6">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </Section>
  );
};

const countFor = (items: readonly FaqItem[], category: string) =>
  items.filter((item) => item.category === category).length;
