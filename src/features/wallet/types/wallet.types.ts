export type TransactionType = 'credit' | 'debit';

export type TransactionCategory =
  'ride' | 'parcel' | 'food' | 'host' | 'topup' | 'payout' | 'transfer';

export interface Transaction {
  id: string;
  title: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  createdAt: string;
}

export interface WalletSummary {
  balance: number;
  currency: string;
  monthlyIn: number;
  monthlyOut: number;
  rewardsPoints: number;
}
