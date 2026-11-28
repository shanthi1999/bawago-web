import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, PhoneCall } from 'lucide-react';
import { site } from '@/shared/config';
import { cn } from '@/shared/lib';
import { useTranslation } from '@/shared/i18n';
import { Section, SectionHeading } from '@/shared/ui';
import { servicesMessages } from '../i18n';
import type { ServiceConfig } from '../types/service.types';

interface ServiceFaqProps {
  service: ServiceConfig;
}

export const ServiceFaq = ({ service }: ServiceFaqProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = useTranslation(servicesMessages).detail;

  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title={t.faqTitle}
            description={t.faqDescription(service.name)}
          />
          <div className="mt-8 rounded-2xl bg-cream p-6">
            <p className="font-semibold text-ink">{t.stillQuestions}</p>
            <p className="mt-1 text-sm text-ink-muted">{t.teamAvailable(t.hours)}</p>
            <a
              href={site.contact.phoneHref}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-600 hover:text-accent-700"
            >
              <PhoneCall className="h-4 w-4" aria-hidden />
              {site.contact.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="space-y-3">
          {service.faqs.map((faq, index) => {
            const open = openIndex === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div
                key={index}
                className={cn(
                  'rounded-2xl border transition-colors',
                  open ? 'border-accent-200 bg-cream' : 'border-line bg-surface',
                )}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[17px] font-medium text-ink"
                >
                  {faq.question}
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors',
                      open ? 'bg-accent-500 text-white' : 'bg-lavender text-ink',
                    )}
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
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 leading-relaxed text-ink-muted">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
