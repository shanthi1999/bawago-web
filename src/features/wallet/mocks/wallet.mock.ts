import type { Transaction, WalletSummary } from '../types/wallet.types';

export const mockSummary: WalletSummary = {
  balance: 2840500,
  currency: 'IDR',
  monthlyIn: 4250000,
  monthlyOut: 1409500,
  rewardsPoints: 1280,
};

export const mockTransactions: Transaction[] = [
  {
    id: 'txn_001',
    title: 'BawaGo Ride',
    description: 'Kelapa Gading to Sudirman',
    amount: 48500,
    type: 'debit',
    category: 'ride',
    createdAt: '2026-11-27T08:42:00+07:00',
  },
  {
    id: 'txn_002',
    title: 'Top up via BCA',
    description: 'Virtual account',
    amount: 1000000,
    type: 'credit',
    category: 'topup',
    createdAt: '2026-11-26T19:10:00+07:00',
  },
  {
    id: 'txn_003',
    title: 'BawaGo Home Food',
    description: 'Dapur Ibu Sari - Nasi Campur',
    amount: 62000,
    type: 'debit',
    category: 'food',
    createdAt: '2026-11-26T12:25:00+07:00',
  },
  {
    id: 'txn_004',
    title: 'Baggage payout',
    description: 'Jakarta to Surabaya trip',
    amount: 350000,
    type: 'credit',
    category: 'payout',
    createdAt: '2026-11-25T16:05:00+07:00',
  },
  {
    id: 'txn_005',
    title: 'BawaGo Parcel',
    description: 'Same-day delivery to Bekasi',
    amount: 27000,
    type: 'debit',
    category: 'parcel',
    createdAt: '2026-11-24T10:18:00+07:00',
  },
  {
    id: 'txn_006',
    title: 'Transfer to Andi',
    description: 'Split ride fare',
    amount: 24000,
    type: 'debit',
    category: 'transfer',
    createdAt: '2026-11-23T21:40:00+07:00',
  },
];
