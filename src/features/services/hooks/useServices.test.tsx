import { waitFor } from '@testing-library/react';
import { renderHookWithProviders } from '@/test/utils';
import { serviceRegistry } from '../data/registry';
import { localizeService } from '../lib/localizeService';
import { useService, useServices } from './useServices';

describe('useServices', () => {
  it('returns all services in English', async () => {
    const { result } = renderHookWithProviders(() => useServices());

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toHaveLength(serviceRegistry.length);
    expect(result.current.data?.[0]?.summary).toBe(serviceRegistry[0]?.summary);
  });

  it('localizes services for Indonesian', async () => {
    const { result } = renderHookWithProviders(() => useServices(), { locale: 'id' });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    const ride = serviceRegistry[0]!;
    expect(result.current.data?.[0]?.summary).toBe(localizeService(ride, 'id').summary);
  });
});

describe('useService', () => {
  it('loads a single service by slug', async () => {
    const { result } = renderHookWithProviders(() => useService('parcel'));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data?.slug).toBe('parcel');
  });

  it('resolves null for unknown services', async () => {
    const { result } = renderHookWithProviders(() => useService('unknown'));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toBeNull();
  });
});
