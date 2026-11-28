import { serviceRegistry } from '../data/registry';
import { servicesApi } from './services.api';

describe('servicesApi (mock mode)', () => {
  it('lists every registered service', async () => {
    await expect(servicesApi.list()).resolves.toEqual(serviceRegistry);
  });

  it('finds a service by slug', async () => {
    await expect(servicesApi.getBySlug('ride')).resolves.toMatchObject({ slug: 'ride' });
  });

  it('returns null for unknown slugs', async () => {
    await expect(servicesApi.getBySlug('teleport')).resolves.toBeNull();
  });
});
