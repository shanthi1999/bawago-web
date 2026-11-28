import { env } from '@/shared/config';
import { API_ENDPOINTS } from '@/shared/constants';
import { httpClient, mockResponse } from '@/shared/lib';
import { serviceRegistry } from '../data/registry';
import type { ServiceConfig } from '../types/service.types';

export const servicesApi = {
  list: async (): Promise<ServiceConfig[]> =>
    env.useMockApi
      ? mockResponse(serviceRegistry)
      : httpClient.get<ServiceConfig[]>(API_ENDPOINTS.services),

  getBySlug: async (slug: string): Promise<ServiceConfig | null> =>
    env.useMockApi
      ? mockResponse(serviceRegistry.find((service) => service.slug === slug) ?? null)
      : httpClient.get<ServiceConfig>(API_ENDPOINTS.service(slug)),
};
