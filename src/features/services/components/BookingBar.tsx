import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarClock,
  CalendarDays,
  CalendarRange,
  ChevronDown,
  Clock,
  LayoutGrid,
  MapPin,
  Navigation,
  Search,
  Zap,
} from 'lucide-react';
import { paths } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { Select, type SelectOption } from '@/shared/ui';
import { serviceRegistry } from '../data/registry';
import { useLocalizeService } from '../hooks/useServices';
import { servicesMessages } from '../i18n';

interface BookingBarProps {
  defaultService?: string;
  className?: string;
}

type When = 'now' | 'later' | 'tomorrow' | 'weekend';

const optionIcon = (icon: ReactNode, className: string) => (
  <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', className)}>
    {icon}
  </span>
);

const whenIcons: Record<When, ReactNode> = {
  now: optionIcon(<Zap className="h-[18px] w-[18px]" />, 'bg-accent-50 text-accent-500'),
  later: optionIcon(<Clock className="h-[18px] w-[18px]" />, 'bg-brand-50 text-brand-600'),
  tomorrow: optionIcon(
    <CalendarClock className="h-[18px] w-[18px]" />,
    'bg-emerald-500/10 text-emerald-500',
  ),
  weekend: optionIcon(
    <CalendarRange className="h-[18px] w-[18px]" />,
    'bg-violet-500/10 text-violet-500',
  ),
};

const whenValues: When[] = ['now', 'later', 'tomorrow', 'weekend'];

const inputClass =
  'w-full min-w-0 truncate bg-transparent text-[15px] font-semibold text-ink placeholder:font-medium placeholder:text-ink-subtle focus:outline-none';

const fieldShell =
  'group flex min-w-0 items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-lavender lg:px-5';

const FieldIcon = ({ children, active = false }: { children: ReactNode; active?: boolean }) => (
  <span
    className={cn(
      'flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-[background-color] duration-200',
      active
        ? 'bg-accent-500 text-white'
        : 'bg-accent-50 text-accent-500 group-hover:bg-accent-500 group-hover:text-white',
    )}
  >
    {children}
  </span>
);

const FieldText = ({ label, children }: { label: string; children: ReactNode }) => (
  <span className="min-w-0 flex-1">
    <span className="block text-xs font-medium text-ink-subtle">{label}</span>
    <span className="mt-0.5 flex items-center gap-1">{children}</span>
  </span>
);

interface SelectFieldProps<T extends string> {
  icon: ReactNode;
  label: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  align?: 'start' | 'end';
  heading: string;
}

function SelectField<T extends string>({
  icon,
  label,
  value,
  options,
  onChange,
  align,
  heading,
}: SelectFieldProps<T>) {
  return (
    <Select
      value={value}
      options={options}
      onChange={onChange}
      ariaLabel={label}
      align={align}
      heading={heading}
      triggerClassName="rounded-2xl focus-visible:ring-2 focus-visible:ring-accent-300"
      renderTrigger={(selected, open) => (
        <span className={cn(fieldShell, open && 'bg-lavender')}>
          <FieldIcon active={open}>{icon}</FieldIcon>
          <FieldText label={label}>
            <span className="truncate text-[15px] font-semibold text-ink">{selected?.label}</span>
          </FieldText>
          <ChevronDown
            className={cn(
              'h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-200',
              open && 'rotate-180 text-accent-500',
            )}
            aria-hidden
          />
        </span>
      )}
    />
  );
}

const InputField = ({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) => (
  <label className={cn(fieldShell, 'cursor-text')}>
    <FieldIcon>{icon}</FieldIcon>
    <FieldText label={label}>{children}</FieldText>
  </label>
);

const Divider = () => (
  <span className="hidden h-10 w-px self-center bg-line lg:block" aria-hidden />
);

export const BookingBar = ({ defaultService = 'ride', className }: BookingBarProps) => {
  const navigate = useNavigate();
  const [service, setService] = useState(defaultService);
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [when, setWhen] = useState<When>('now');
  const t = useTranslation(servicesMessages);
  const localize = useLocalizeService();

  const whenOptions = useMemo<SelectOption<When>[]>(
    () =>
      whenValues.map((value) => ({
        value,
        ...t.booking.whenOptions[value],
        icon: whenIcons[value],
      })),
    [t],
  );

  const serviceOptions = useMemo<SelectOption[]>(
    () =>
      serviceRegistry
        .filter((item) => item.category !== 'finance')
        .map(localize)
        .map((item) => {
          const Icon = item.icon;
          return {
            value: item.slug,
            label: item.shortName,
            description: item.tagline,
            badge: item.status === 'coming-soon' ? t.tile.soon : undefined,
            icon: (
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${item.color}14`, color: item.color }}
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden />
              </span>
            ),
          };
        }),
    [localize, t],
  );

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const target = serviceRegistry.find((item) => item.slug === service);
    navigate(target?.href ?? paths.service(service));
  };

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      aria-label={t.booking.form}
      className={cn(
        'grid w-full gap-1 rounded-[2rem] bg-surface p-2 shadow-lift ring-1 ring-line sm:grid-cols-2 lg:grid-cols-[1fr_auto_1.25fr_auto_1.25fr_auto_1fr_auto] lg:items-center lg:rounded-full',
        className,
      )}
    >
      <SelectField
        icon={<LayoutGrid className="h-[18px] w-[18px]" aria-hidden />}
        label={t.booking.service}
        heading={t.booking.serviceHeading}
        value={service}
        options={serviceOptions}
        onChange={setService}
      />

      <Divider />

      <InputField
        icon={<MapPin className="h-[18px] w-[18px]" aria-hidden />}
        label={t.booking.pickup}
      >
        <input
          value={pickup}
          onChange={(event) => setPickup(event.target.value)}
          placeholder={t.booking.pickupPlaceholder}
          className={inputClass}
        />
      </InputField>

      <Divider />

      <InputField
        icon={<Navigation className="h-[18px] w-[18px]" aria-hidden />}
        label={t.booking.destination}
      >
        <input
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
          placeholder={t.booking.destinationPlaceholder}
          className={inputClass}
        />
      </InputField>

      <Divider />

      <SelectField
        icon={<CalendarDays className="h-[18px] w-[18px]" aria-hidden />}
        label={t.booking.when}
        heading={t.booking.whenHeading}
        value={when}
        options={whenOptions}
        onChange={setWhen}
        align="end"
      />

      <button
        type="submit"
        className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-accent-500 px-8 text-[15px] font-semibold text-white shadow-orange transition-all hover:-translate-y-0.5 hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:col-span-2 lg:col-span-1 lg:ml-1"
      >
        <Search className="h-5 w-5" aria-hidden />
        {t.booking.search}
      </button>
    </form>
  );
};
