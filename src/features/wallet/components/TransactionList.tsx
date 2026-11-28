import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { ErrorState, Skeleton } from '@/shared/ui';
import { useTransactions } from '../hooks/useWallet';
import { useWalletUi, type TransactionFilter } from '../store/walletUi.store';
import { walletMessages } from '../i18n';
import { TransactionRow } from './TransactionRow';

const filters: TransactionFilter[] = ['all', 'credit', 'debit'];

interface TransactionListProps {
  limit?: number;
  showFilters?: boolean;
  className?: string;
}

export const TransactionList = ({ limit, showFilters = true, className }: TransactionListProps) => {
  const { data, isPending, isError, refetch } = useTransactions();
  const { filter, setFilter, balanceHidden } = useWalletUi();
  const t = useTranslation(walletMessages);

  const items = (data ?? [])
    .filter((txn) => !showFilters || filter === 'all' || txn.type === filter)
    .slice(0, limit);

  return (
    <div className={cn('rounded-3xl border border-line bg-surface p-6', className)}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-ink">{t.activity}</h2>
        {showFilters && (
          <div
            role="tablist"
            aria-label={t.filtersLabel}
            className="flex gap-1 rounded-full bg-lavender p-1"
          >
            {filters.map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={filter === option}
                onClick={() => setFilter(option)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all',
                  filter === option
                    ? 'bg-surface text-ink shadow-sm'
                    : 'text-ink-muted hover:text-ink',
                )}
              >
                {t.filters[option]}
              </button>
            ))}
          </div>
        )}
      </div>

      {isError && (
        <div className="mt-6">
          <ErrorState onRetry={() => refetch()} />
        </div>
      )}

      <ul className="mt-2 divide-y divide-line">
        {isPending &&
          Array.from({ length: limit ?? 5 }, (_, index) => (
            <li key={index} className="flex items-center gap-4 py-4">
              <Skeleton className="h-11 w-11 rounded-2xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-24" />
              </div>
            </li>
          ))}

        {items.map((txn) => (
          <li key={txn.id}>
            <TransactionRow transaction={txn} hidden={balanceHidden} />
          </li>
        ))}

        {!isPending && !isError && items.length === 0 && (
          <li className="py-10 text-center text-sm text-ink-muted">{t.empty}</li>
        )}
      </ul>
    </div>
  );
};
