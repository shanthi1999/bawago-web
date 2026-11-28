import { Eye, EyeOff, Wifi } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { cn, formatCurrency } from '@/shared/lib';
import { Skeleton } from '@/shared/ui';
import { useWalletSummary } from '../hooks/useWallet';
import { useWalletUi } from '../store/walletUi.store';
import { walletMessages } from '../i18n';

interface BalanceCardProps {
  className?: string;
  compact?: boolean;
}

export const BalanceCard = ({ className, compact = false }: BalanceCardProps) => {
  const { data, isPending } = useWalletSummary();
  const { balanceHidden, toggleBalance } = useWalletUi();
  const t = useTranslation(walletMessages).balance;
  const mask = (value: string) => (balanceHidden ? 'Rp ••••••' : value);

  return (
    <div
      className={cn(
        'relative isolate overflow-hidden rounded-[1.75rem] bg-brand-950 p-6 text-white shadow-lift sm:p-7',
        className,
      )}
    >
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(90%_80%_at_100%_0%,rgb(var(--accent-500)/0.55)_0%,transparent_60%),radial-gradient(70%_70%_at_0%_100%,rgba(69,82,234,0.6)_0%,transparent_70%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 -z-10 opacity-[0.15] [background-image:repeating-linear-gradient(115deg,transparent_0_22px,rgba(255,255,255,0.5)_22px_23px)]"
        aria-hidden
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-display text-sm font-bold tracking-tight">
            bawa<span className="text-accent-300">go</span> wallet
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Wifi className="h-4 w-4 rotate-90 text-white/60" aria-hidden />
          <button
            type="button"
            onClick={toggleBalance}
            aria-label={balanceHidden ? t.show : t.hide}
            className="rounded-full p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            {balanceHidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <p className="mt-8 text-[13px] text-white/70">{t.total}</p>
      {isPending || !data ? (
        <Skeleton className="mt-2 h-10 w-56 bg-white/20" />
      ) : (
        <p className="mt-1 font-display text-[2.25rem] font-bold leading-none tracking-[-0.03em]">
          {mask(formatCurrency(data.balance, data.currency))}
        </p>
      )}

      {!compact && data && (
        <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-5 text-sm">
          <div>
            <p className="text-[12px] text-white/60">{t.moneyIn}</p>
            <p className="mt-1 font-semibold">
              {mask(formatCurrency(data.monthlyIn, data.currency))}
            </p>
          </div>
          <div>
            <p className="text-[12px] text-white/60">{t.moneyOut}</p>
            <p className="mt-1 font-semibold">
              {mask(formatCurrency(data.monthlyOut, data.currency))}
            </p>
          </div>
          <div>
            <p className="text-[12px] text-white/60">{t.points}</p>
            <p className="mt-1 font-semibold">{data.rewardsPoints.toLocaleString('id-ID')}</p>
          </div>
        </div>
      )}

      {compact && (
        <div className="mt-6 flex items-center justify-between text-[12px] text-white/60">
          <span>Andi Pratama</span>
          <span className="font-mono tracking-widest">•••• 4021</span>
        </div>
      )}
    </div>
  );
};
