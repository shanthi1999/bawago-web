interface ImportMetaEnv {
  readonly VITE_APP_NAME?: string;
  readonly VITE_APP_ENV?: 'development' | 'staging' | 'production' | 'test';
  readonly VITE_APP_URL?: string;
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_API_TIMEOUT_MS?: string;
  readonly VITE_USE_MOCK_API?: string;
  readonly VITE_MOCK_DELAY_MS?: string;
  readonly VITE_DEFAULT_LOCALE?: 'en' | 'id';
  readonly VITE_DEFAULT_CURRENCY?: string;
  readonly VITE_DEFAULT_PALETTE?: string;
  readonly VITE_DEFAULT_COLOR_MODE?: 'light' | 'dark' | 'system';
  readonly VITE_FEATURE_WALLET?: string;
  readonly VITE_FEATURE_CHATBOT?: string;
  readonly VITE_FEATURE_PROVIDERS?: string;
  readonly VITE_FEATURE_COMING_SOON_SERVICES?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
