import { useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { isEnabled } from '@/shared/config';
import { useLocale } from '@/shared/i18n';
import { servicesApi } from '../api/services.api';
import { localizeService } from '../lib/localizeService';
import type { ServiceConfig } from '../types/service.types';

export const serviceKeys = {
  all: ['services'] as const,
  detail: (slug: string) => [...serviceKeys.all, slug] as const,
};

export const useLocalizeService = () => {
  const locale = useLocale();
  return useCallback((service: ServiceConfig) => localizeService(service, locale), [locale]);
};

export const useServices = () => {
  const localize = useLocalizeService();
  return useQuery({
    queryKey: serviceKeys.all,
    queryFn: servicesApi.list,
    select: useCallback(
      (services: ServiceConfig[]) =>
        (isEnabled('comingSoonServices')
          ? services
          : services.filter((service) => service.status === 'live')
        ).map(localize),
      [localize],
    ),
  });
};

export const useService = (slug: string) => {
  const localize = useLocalizeService();
  return useQuery({
    queryKey: serviceKeys.detail(slug),
    queryFn: () => servicesApi.getBySlug(slug),
    enabled: Boolean(slug),
    select: useCallback(
      (service: Awaited<ReturnType<typeof servicesApi.getBySlug>>) =>
        service ? localize(service) : service,
      [localize],
    ),
  });
};
