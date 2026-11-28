export const STORAGE_KEYS = {
  theme: 'bawago-theme',
  locale: 'bawago-locale',
  walletUi: 'bawago-wallet-ui',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
