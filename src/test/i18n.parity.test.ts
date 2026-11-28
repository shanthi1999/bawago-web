import { aboutMessages } from '@/features/about';
import { helpMessages } from '@/features/help';
import { marketingMessages } from '@/features/marketing';
import { opportunitiesMessages } from '@/features/opportunities';
import { preferencesMessages } from '@/features/preferences';
import { serviceRegistry, servicesMessages } from '@/features/services';
import { supportMessages } from '@/features/support';
import { walletMessages } from '@/features/wallet';
import { layoutMessages } from '@/shared/layout';
import { localizeService } from '@/features/services';

const dictionaries = {
  about: aboutMessages,
  help: helpMessages,
  layout: layoutMessages,
  marketing: marketingMessages,
  opportunities: opportunitiesMessages,
  preferences: preferencesMessages,
  services: servicesMessages,
  support: supportMessages,
  wallet: walletMessages,
};

const shapeOf = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(shapeOf);
  if (typeof value === 'function') return 'function';
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, shapeOf((value as Record<string, unknown>)[key])]),
    );
  }
  return typeof value;
};

const emptyStrings = (value: unknown, path = ''): string[] => {
  if (typeof value === 'string') return value.trim() ? [] : [path];
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      emptyStrings(child, path ? `${path}.${key}` : key),
    );
  }
  return [];
};

describe('i18n parity', () => {
  it.each(Object.entries(dictionaries))(
    '%s has identical English and Indonesian structure',
    (_name, dictionary) => {
      expect(shapeOf(dictionary.id)).toEqual(shapeOf(dictionary.en));
    },
  );

  it.each(Object.entries(dictionaries))('%s has no empty translations', (_name, dictionary) => {
    expect(emptyStrings(dictionary.en)).toEqual([]);
    expect(emptyStrings(dictionary.id)).toEqual([]);
  });

  it('translates every service into Indonesian', () => {
    const untranslated = serviceRegistry
      .filter((service) => localizeService(service, 'id').summary === service.summary)
      .map((service) => service.slug);
    expect(untranslated).toEqual([]);
  });
});
