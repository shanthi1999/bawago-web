import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/shared/constants';
import type { TransactionType } from '../types/wallet.types';

export type TransactionFilter = 'all' | TransactionType;

interface WalletUiState {
  balanceHidden: boolean;
  filter: TransactionFilter;
  toggleBalance: () => void;
  setFilter: (filter: TransactionFilter) => void;
}

export const useWalletUi = create<WalletUiState>()(
  persist(
    (set) => ({
      balanceHidden: false,
      filter: 'all',
      toggleBalance: () => set((state) => ({ balanceHidden: !state.balanceHidden })),
      setFilter: (filter) => set({ filter }),
    }),
    {
      name: STORAGE_KEYS.walletUi,
      partialize: (state) => ({ balanceHidden: state.balanceHidden }),
    },
  ),
);
