import { useMemo } from 'react';
import { ChevronDown, Globe2 } from 'lucide-react';
import { useLocale, useTranslation, toIntlLocale } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { Select, type SelectOption } from '@/shared/ui';
import { countries, findCountry, getCountryName, GLOBAL_COUNTRY_ID } from '../data/countries';
import { authMessages } from '../i18n';

interface CountrySelectProps {
  value: string;
  onChange: (id: string) => void;
}

const Flag = ({ id }: { id: string }) => (
  <span className="flex h-6 min-w-[1.75rem] items-center justify-center rounded-md bg-lavender px-1 text-[11px] font-bold text-ink">
    {id === GLOBAL_COUNTRY_ID ? <Globe2 className="h-3.5 w-3.5" aria-hidden /> : id}
  </span>
);

export const CountrySelect = ({ value, onChange }: CountrySelectProps) => {
  const t = useTranslation(authMessages).phone;
  const intlLocale = toIntlLocale(useLocale());

  const options = useMemo<SelectOption[]>(
    () =>
      countries.map((country) => ({
        value: country.id,
        label:
          country.id === GLOBAL_COUNTRY_ID ? t.tenDigit : getCountryName(country.id, intlLocale),
        description: country.dialCode || t.noCountryCode,
        icon: <Flag id={country.id} />,
      })),
    [intlLocale, t.noCountryCode, t.tenDigit],
  );

  return (
    <Select
      value={value}
      options={options}
      onChange={onChange}
      ariaLabel={t.countryCode}
      heading={t.countryCode}
      className="shrink-0"
      menuClassName="w-[min(18rem,calc(100vw-4rem))]"
      renderTrigger={(selected, open) => {
        const country = findCountry(selected?.value ?? value);
        return (
          <span className="flex h-14 items-center gap-2 border-r border-line pl-4 pr-3 text-[15px] font-semibold text-ink">
            <Flag id={country.id} />
            <span>{country.dialCode || t.tenDigit}</span>
            <ChevronDown
              className={cn('h-4 w-4 text-ink-subtle transition-transform', open && 'rotate-180')}
              aria-hidden
            />
          </span>
        );
      }}
    />
  );
};
