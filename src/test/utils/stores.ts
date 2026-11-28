import type { StoreApi, UseBoundStore } from 'zustand';
import { useChatbot } from '@/features/support';
import { useWalletUi } from '@/features/wallet';
import { useLocaleStore } from '@/shared/i18n';
import { useThemeStore } from '@/shared/theme';

type ResettableStore = UseBoundStore<StoreApi<object>>;

const stores = [useThemeStore, useLocaleStore, useWalletUi, useChatbot] as ResettableStore[];

export const resetStores = () => {
  stores.forEach((store) => store.setState(store.getInitialState(), true));
};
