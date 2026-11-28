import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, MapPin, Star } from 'lucide-react';
import type { ServiceConfig } from '@/features/services';
import { paths } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { opportunitiesMessages } from '../i18n';
import type { Opportunity } from '../types/opportunity.types';

interface OpportunityCardProps {
  item: Opportunity;
  service: ServiceConfig | undefined;
}

export const OpportunityCard = ({ item, service }: OpportunityCardProps) => {
  const t = useTranslation(opportunitiesMessages).board;
  const Icon = service?.icon;
  const href = service?.href ?? paths.service(item.service);

  return (
    <article className="group flex h-full flex-col rounded-3xl bg-surface p-6 shadow-soft ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-start justify-between gap-3">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold"
          style={{
            backgroundColor: `${service?.color ?? '#4552ea'}14`,
            color: service?.color ?? '#4552ea',
          }}
        >
          {Icon && <Icon className="h-3.5 w-3.5" aria-hidden />}
          {service?.name ?? item.service}
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
          {item.rating.toFixed(1)}
          <span className="font-normal text-ink-subtle">{t.reviews(item.reviews)}</span>
        </span>
      </div>

      {item.route && (
        <p className="mt-5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          {item.route}
        </p>
      )}
      <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink">
        {item.title}
      </h3>

      {item.schedule && (
        <p className="mt-3 flex items-center gap-1.5 text-sm text-ink-muted">
          <Calendar className="h-4 w-4 shrink-0" aria-hidden />
          {item.schedule}
        </p>
      )}

      {item.provider && (
        <div className="mt-5 border-t border-line pt-4">
          <p className="font-semibold text-ink">{item.provider}</p>
          {item.providerRole && <p className="text-sm text-ink-muted">{item.providerRole}</p>}
        </div>
      )}

      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
        <div>
          <p className="font-display text-2xl font-semibold text-ink">
            {item.price}
            {item.priceNote && (
              <span className="text-sm font-medium text-ink-muted">{item.priceNote}</span>
            )}
          </p>
          {item.capacity && (
            <p className="mt-1 text-xs font-medium text-emerald-600">{item.capacity}</p>
          )}
        </div>
        <Link
          to={href}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-night px-4 text-sm font-semibold text-white transition-colors group-hover:bg-accent-500"
        >
          {t.viewMatch}
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
};
