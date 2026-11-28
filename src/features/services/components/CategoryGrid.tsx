import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { paths } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { cn, fadeUp, mountProps, stagger } from '@/shared/lib';
import { ErrorState, Skeleton } from '@/shared/ui';
import { useServices } from '../hooks/useServices';
import { servicesMessages } from '../i18n';
import type { ServiceConfig } from '../types/service.types';

type TileVariant = 'featured' | 'wide' | 'default';

const gridClass =
  'grid auto-rows-[210px] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:auto-rows-[228px] lg:grid-cols-4';

const spanClass: Record<TileVariant, string> = {
  featured: 'col-span-2 row-span-2',
  wide: 'col-span-full',
  default: '',
};

const glass = 'bg-white/15 ring-1 ring-white/25 backdrop-blur-md';

const variantFor = (service: ServiceConfig, index: number): TileVariant => {
  if (index === 0) return 'featured';
  if (service.category === 'finance') return 'wide';
  return 'default';
};

const Highlights = ({ items }: { items: string[] }) => (
  <span className="mt-4 hidden flex-wrap gap-2 sm:flex">
    {items.map((highlight) => (
      <span
        key={highlight}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white',
          glass,
        )}
      >
        <Check className="h-3.5 w-3.5 text-accent-300" aria-hidden />
        {highlight}
      </span>
    ))}
  </span>
);

const CtaPill = ({ label }: { label: string }) => (
  <span className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-accent-500 pl-5 pr-2 text-sm font-semibold text-white shadow-orange transition-colors group-hover:bg-accent-600">
    {label}
    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-accent-500 transition-transform duration-300 group-hover:translate-x-0.5">
      <ArrowRight className="h-4 w-4" aria-hidden />
    </span>
  </span>
);

const ServiceTile = ({ service, variant }: { service: ServiceConfig; variant: TileVariant }) => {
  const Icon = service.icon;
  const soon = service.status === 'coming-soon';
  const large = variant !== 'default';
  const t = useTranslation(servicesMessages);

  return (
    <Link
      to={service.href ?? paths.service(service.slug)}
      className={cn(
        'group relative isolate flex h-full overflow-hidden rounded-3xl bg-night p-4 shadow-soft transition-shadow duration-300 hover:shadow-lift focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-300 sm:p-5',
        variant === 'wide'
          ? 'flex-col justify-between sm:flex-row sm:items-end sm:p-7'
          : 'flex-col justify-between',
      )}
    >
      <img
        src={service.image}
        alt=""
        loading="lazy"
        className={cn(
          'absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]',
          soon && 'grayscale-[35%]',
        )}
      />
      <span
        className={cn(
          'absolute inset-0 -z-10 transition-opacity duration-300',
          variant === 'featured' && 'bg-gradient-to-t from-night via-night/55 to-night/5',
          variant === 'wide' && 'bg-gradient-to-r from-night via-night/75 to-night/10',
          variant === 'default' &&
            'bg-gradient-to-t from-night/95 via-night/40 to-night/0 group-hover:from-night',
        )}
        aria-hidden
      />

      <span
        className={cn('flex items-start justify-between gap-2', variant === 'wide' && 'sm:hidden')}
      >
        <span
          className={cn(
            'flex shrink-0 items-center justify-center bg-surface shadow-soft',
            large ? 'h-14 w-14 rounded-2xl' : 'h-11 w-11 rounded-xl',
          )}
        >
          <Icon
            className={large ? 'h-7 w-7' : 'h-5 w-5'}
            style={{ color: service.color }}
            strokeWidth={1.9}
            aria-hidden
          />
        </span>

        {soon ? (
          <span className="whitespace-nowrap rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink shadow-soft">
            <span className="sm:hidden">{t.tile.soon}</span>
            <span className="hidden sm:inline">{t.tile.comingSoon}</span>
          </span>
        ) : (
          <span
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-full text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-accent-500 group-hover:ring-accent-500',
              glass,
            )}
            aria-hidden
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        )}
      </span>

      <span className={cn('flex gap-5', variant === 'wide' && 'sm:items-center')}>
        {variant === 'wide' && (
          <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-surface shadow-soft sm:flex">
            <Icon
              className="h-8 w-8"
              style={{ color: service.color }}
              strokeWidth={1.9}
              aria-hidden
            />
          </span>
        )}
        <span className="block min-w-0">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-300">
            {large
              ? `${t.categories[service.category]} · ${service.tagline}`
              : t.categories[service.category]}
          </span>
          <h3
            className={cn(
              'mt-1 font-display font-semibold text-white',
              variant === 'featured' && 'text-3xl sm:text-4xl',
              variant === 'wide' && 'text-2xl sm:text-3xl',
              variant === 'default' && 'text-lg sm:text-xl',
            )}
          >
            {service.shortName}
          </h3>
          {large ? (
            <span className="mt-2 block max-w-lg text-sm leading-relaxed text-white/75 sm:text-[15px]">
              {service.summary}
            </span>
          ) : (
            <span className="mt-0.5 line-clamp-1 text-[13px] text-white/70">{service.tagline}</span>
          )}
          {variant === 'featured' && <Highlights items={service.highlights.slice(0, 3)} />}
          {variant === 'featured' && <CtaPill label={t.tile.book(service.shortName)} />}
        </span>
      </span>

      {variant === 'wide' && (
        <span className="hidden shrink-0 sm:block">
          <Highlights items={service.highlights.slice(0, 3)} />
          <span className="flex justify-end">
            <CtaPill label={t.tile.open(service.name)} />
          </span>
        </span>
      )}
    </Link>
  );
};

export const CategoryGrid = () => {
  const { data, isPending, isError, refetch } = useServices();

  if (isPending) {
    return (
      <div className={gridClass}>
        {Array.from({ length: 9 }, (_, index) => (
          <Skeleton key={index} className={cn('rounded-3xl', index === 0 && spanClass.featured)} />
        ))}
      </div>
    );
  }

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <motion.ul variants={stagger(0.05)} {...mountProps} className={gridClass}>
      {data.map((service, index) => {
        const variant = variantFor(service, index);
        return (
          <motion.li
            key={service.slug}
            variants={fadeUp}
            className={cn('min-w-0', spanClass[variant])}
          >
            <ServiceTile service={service} variant={variant} />
          </motion.li>
        );
      })}
    </motion.ul>
  );
};
