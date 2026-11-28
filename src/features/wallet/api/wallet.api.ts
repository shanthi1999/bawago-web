import { env } from '@/shared/config';
import { API_ENDPOINTS } from '@/shared/constants';
import { httpClient, mockResponse } from '@/shared/lib';
import { mockSummary, mockTransactions } from '../mocks/wallet.mock';
import type { Transaction, WalletSummary } from '../types/wallet.types';

export const walletApi = {
  getSummary: (): Promise<WalletSummary> =>
    env.useMockApi
      ? mockResponse(mockSummary)
      : httpClient.get<WalletSummary>(API_ENDPOINTS.walletSummary),

  getTransactions: (): Promise<Transaction[]> =>
    env.useMockApi
      ? mockResponse(mockTransactions)
      : httpClient.get<Transaction[]>(API_ENDPOINTS.walletTransactions),
};
