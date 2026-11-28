import { ArrowDownToLine, ArrowUpRight, Plus, QrCode, type LucideIcon } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { walletMessages } from '../i18n';

type ActionKey = 'topUp' | 'pay' | 'transfer' | 'scan';

/** Each icon gets its own hover motion so the buttons feel alive and distinct. */
const actions: { key: ActionKey; icon: LucideIcon; iconMotion: string }[] = [
  { key: 'topUp', icon: Plus, iconMotion: 'group-hover:rotate-90' },
  {
    key: 'pay',
    icon: ArrowUpRight,
    iconMotion: 'group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
  },
  { key: 'transfer', icon: ArrowDownToLine, iconMotion: 'group-hover:translate-y-0.5' },
  { key: 'scan', icon: QrCode, iconMotion: 'group-hover:scale-110' },
];

interface QuickActionsProps {
  className?: string;
  bordered?: boolean;
}

export const QuickActions = ({ className, bordered = false }: QuickActionsProps) => {
  const t = useTranslation(walletMessages).actions;

  return (
    <div
      className={cn(
        'grid grid-cols-4 gap-2',
        bordered && 'rounded-3xl border border-line bg-surface p-3',
        className,
      )}
    >
      {actions.map(({ key, icon: Icon, iconMotion }) => (
        <button
          key={key}
          type="button"
          className="group relative flex flex-col items-center gap-2 overflow-hidden rounded-2xl border border-line bg-lavender/70 px-1 py-3.5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-accent-300 hover:bg-surface hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 active:translate-y-0 active:scale-95 active:shadow-none motion-reduce:transform-none motion-reduce:transition-none"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-50 text-accent-600 shadow-sm transition-all duration-200 group-hover:scale-110 group-hover:bg-accent-500 group-hover:text-white group-hover:shadow-orange group-active:scale-95 motion-reduce:transform-none">
            <Icon
              className={cn(
                'h-5 w-5 transition-transform duration-300 ease-out motion-reduce:transform-none',
                iconMotion,
              )}
              strokeWidth={2.2}
              aria-hidden
            />
          </span>
          <span className="text-center text-[13px] font-semibold leading-tight text-ink">
            {t[key]}
          </span>
          <span
            aria-hidden
            className="absolute inset-x-4 bottom-0 h-0.5 origin-center scale-x-0 rounded-full bg-accent-500 transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none"
          />
        </button>
      ))}
    </div>
  );
};
