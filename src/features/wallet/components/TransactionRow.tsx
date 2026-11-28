import {
  ArrowDownLeft,
  BedDouble,
  Car,
  ChefHat,
  Package,
  Repeat,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { cn, formatCurrency, formatDate } from '@/shared/lib';
import type { Transaction, TransactionCategory } from '../types/wallet.types';
import { walletMessages } from '../i18n';

const categoryStyles: Record<TransactionCategory, { icon: LucideIcon; className: string }> = {
  ride: { icon: Car, className: 'bg-brand-50 text-brand-600' },
  parcel: { icon: Package, className: 'bg-orange-500/10 text-orange-500' },
  food: { icon: ChefHat, className: 'bg-rose-500/10 text-rose-500' },
  host: { icon: BedDouble, className: 'bg-cyan-500/10 text-cyan-500' },
  topup: { icon: Wallet, className: 'bg-emerald-500/10 text-emerald-500' },
  payout: { icon: ArrowDownLeft, className: 'bg-emerald-500/10 text-emerald-500' },
  transfer: { icon: Repeat, className: 'bg-violet-500/10 text-violet-500' },
};

interface TransactionRowProps {
  transaction: Transaction;
  hidden?: boolean;
  dense?: boolean;
}

export const TransactionRow = ({
  transaction,
  hidden = false,
  dense = false,
}: TransactionRowProps) => {
  const { icon: Icon, className } = categoryStyles[transaction.category];
  const credit = transaction.type === 'credit';
  const { dateLocale } = useTranslation(walletMessages);
  return (
    <div className={cn('flex items-center gap-3.5', dense ? 'py-3' : 'py-4')}>
      <span
        className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl', className)}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold text-ink">{transaction.title}</p>
        <p className="truncate text-[13px] text-ink-muted">
          {dense
            ? formatDate(transaction.createdAt, { day: 'numeric', month: 'short' }, dateLocale)
            : `${transaction.description} · ${formatDate(transaction.createdAt, undefined, dateLocale)}`}
        </p>
      </div>
      <p
        className={cn(
          'shrink-0 text-[15px] font-semibold tabular-nums',
          credit ? 'text-emerald-500' : 'text-ink',
        )}
      >
        {credit ? '+' : '−'}
        {hidden ? 'Rp ••••' : formatCurrency(transaction.amount)}
      </p>
    </div>
  );
};
