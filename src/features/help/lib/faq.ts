import type { ServiceConfig } from '@/features/services';
import type { FaqItem, HelpFilters } from '../types/help.types';

export const GENERAL_CATEGORY = 'general';

interface GeneralFaq {
  question: string;
  answer: string;
}

/** Builds the FAQ list from the (already localised) services plus one general question. */
export const buildFaqItems = (
  services: readonly ServiceConfig[],
  general: GeneralFaq,
): FaqItem[] => [
  { id: GENERAL_CATEGORY, category: GENERAL_CATEGORY, ...general },
  ...services.flatMap((service) =>
    service.faqs.map((faq, index) => ({
      id: `${service.slug}-${index}`,
      category: service.slug,
      question: faq.question,
      answer: faq.answer,
    })),
  ),
];

export const filterFaqs = (
  items: readonly FaqItem[],
  { query, category }: HelpFilters,
): FaqItem[] => {
  const needle = query.trim().toLowerCase();

  return items.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    if (!needle) return true;
    return `${item.question} ${item.answer}`.toLowerCase().includes(needle);
  });
};
