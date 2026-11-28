import { serviceRegistry } from '../data/registry';
import { localizeService } from './localizeService';

describe('localizeService', () => {
  const ride = serviceRegistry[0]!;

  it('returns the source service for English', () => {
    expect(localizeService(ride, 'en')).toBe(ride);
  });

  it('overlays Indonesian copy while keeping icons and identity', () => {
    const localized = localizeService(ride, 'id');
    expect(localized.slug).toBe(ride.slug);
    expect(localized.tagline).not.toBe(ride.tagline);
    expect(localized.offerings[0]?.icon).toBe(ride.offerings[0]?.icon);
  });

  it('covers every registered service in Indonesian', () => {
    serviceRegistry.forEach((service) => {
      expect(localizeService(service, 'id').summary).not.toBe(service.summary);
    });
  });
});
