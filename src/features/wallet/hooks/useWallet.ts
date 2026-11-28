import { useQuery } from '@tanstack/react-query';
import { walletApi } from '../api/wallet.api';

export const walletKeys = {
  all: ['wallet'] as const,
  summary: () => [...walletKeys.all, 'summary'] as const,
  transactions: () => [...walletKeys.all, 'transactions'] as const,
};

export const useWalletSummary = () =>
  useQuery({ queryKey: walletKeys.summary(), queryFn: walletApi.getSummary });

export const useTransactions = () =>
  useQuery({ queryKey: walletKeys.transactions(), queryFn: walletApi.getTransactions });
