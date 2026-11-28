import type { Locale } from '@/shared/i18n';
import type { ServiceConfig, ServiceText } from '../types/service.types';
import { serviceTextId } from '../i18n/content.id';

const overlays: Record<Locale, Record<string, ServiceText>> = {
  en: {},
  id: serviceTextId,
};

export const localizeService = (service: ServiceConfig, locale: Locale): ServiceConfig => {
  const text = overlays[locale][service.slug];
  if (!text) return service;
  return {
    ...service,
    ...text,
    offerings: service.offerings.map((offering, index) => ({
      ...offering,
      ...text.offerings[index],
    })),
  };
};
