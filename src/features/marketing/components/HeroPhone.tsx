import { Bell, Plus, Search } from 'lucide-react';
import { serviceRegistry } from '@/features/services';
import { useTranslation } from '@/shared/i18n';
import { PhoneFrame } from '@/shared/ui';
import { marketingMessages } from '../i18n';

interface HeroPhoneProps {
  className?: string;
}

export const HeroPhone = ({ className }: HeroPhoneProps) => {
  const t = useTranslation(marketingMessages).phone;

  return (
    <PhoneFrame className={className}>
      <div className="px-5 pb-4 pt-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/images/avatar-1.jpg" alt="" className="h-9 w-9 rounded-full object-cover" />
            <div>
              <p className="text-[10px] text-ink-subtle">{t.greeting}</p>
              <p className="text-[13px] font-semibold text-ink">Andi Pratama</p>
            </div>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lavender">
            <Bell className="h-4 w-4 text-ink" aria-hidden />
          </span>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-lavender px-3 py-2.5 text-[11px] text-ink-subtle">
          <Search className="h-3.5 w-3.5" aria-hidden />
          {t.search}
        </div>
      </div>

      <div className="px-4">
        <div className="relative overflow-hidden rounded-2xl bg-accent-500 p-4 text-white">
          <p className="text-[10px] text-white/80">{t.balance}</p>
          <p className="font-display text-lg font-semibold">Rp 2.840.500</p>
          <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[10px] font-semibold text-accent-600">
            <Plus className="h-3 w-3" aria-hidden />
            {t.topUp}
          </span>
          <span className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-white/15" />
        </div>
      </div>

      <p className="px-5 pt-4 text-[12px] font-semibold text-ink">{t.browse}</p>
      <div className="grid grid-cols-4 gap-y-3 px-3 pb-3 pt-3">
        {serviceRegistry.slice(0, 8).map((service) => {
          const Icon = service.icon;
          return (
            <div key={service.slug} className="flex flex-col items-center gap-1.5">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full"
                style={{ backgroundColor: `${service.color}14`, color: service.color }}
              >
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="text-[10px] font-medium text-ink">{service.shortName}</span>
            </div>
          );
        })}
      </div>

      <div className="px-4 pb-6">
        <div className="flex items-center gap-3 rounded-2xl border border-line p-2">
          <img src="/images/parcel.jpg" alt="" className="h-12 w-12 rounded-xl object-cover" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold text-ink">{t.parcel}</p>
            <p className="text-[10px] text-ink-subtle">{t.parcelMeta}</p>
          </div>
          <span className="rounded-full bg-brand-600 px-2.5 py-1 text-[10px] font-semibold text-white">
            {t.track}
          </span>
        </div>
      </div>
    </PhoneFrame>
  );
};
