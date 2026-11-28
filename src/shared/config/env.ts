import {
  APP_ENVIRONMENTS,
  COLOR_MODES,
  SUPPORTED_CURRENCIES,
  SUPPORTED_LOCALES,
} from '@/shared/constants';

type RawValue = string | boolean | undefined;

export type RawEnv = Partial<Record<string, RawValue>>;

const text = (value: RawValue) => (typeof value === 'string' ? value.trim() : undefined);

export const parseString = (value: RawValue, fallback: string) => text(value) || fallback;

export const parseBoolean = (value: RawValue, fallback: boolean) => {
  if (typeof value === 'boolean') return value;
  const normalized = text(value)?.toLowerCase();
  if (normalized === 'true' || normalized === '1' || normalized === 'yes') return true;
  if (normalized === 'false' || normalized === '0' || normalized === 'no') return false;
  return fallback;
};

export const parseNumber = (
  value: RawValue,
  fallback: number,
  { min = Number.NEGATIVE_INFINITY, max = Number.POSITIVE_INFINITY } = {},
) => {
  const raw = text(value);
  if (!raw) return fallback;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= min && parsed <= max ? parsed : fallback;
};

export const parseEnum = <T extends string>(
  value: RawValue,
  options: readonly T[],
  fallback: T,
) => {
  const raw = text(value);
  return options.find((option) => option.toLowerCase() === raw?.toLowerCase()) ?? fallback;
};

export const parseUrl = (value: RawValue, fallback: string) => {
  const raw = text(value);
  if (!raw) return fallback;
  try {
    return new URL(raw).toString().replace(/\/+$/, '');
  } catch {
    return fallback;
  }
};

export const createEnv = (raw: RawEnv) => ({
  appName: parseString(raw.VITE_APP_NAME, 'BawaGo'),
  appEnv: parseEnum(raw.VITE_APP_ENV, APP_ENVIRONMENTS, raw.PROD ? 'production' : 'development'),
  appUrl: parseUrl(raw.VITE_APP_URL, 'http://localhost:5173'),
  apiBaseUrl: parseUrl(raw.VITE_API_BASE_URL, 'https://api.bawago.com'),
  apiTimeoutMs: parseNumber(raw.VITE_API_TIMEOUT_MS, 15000, { min: 1000, max: 120000 }),
  useMockApi: parseBoolean(raw.VITE_USE_MOCK_API, true),
  mockDelayMs: parseNumber(raw.VITE_MOCK_DELAY_MS, 350, { min: 0, max: 10000 }),
  defaultLocale: parseEnum(raw.VITE_DEFAULT_LOCALE, SUPPORTED_LOCALES, 'en'),
  defaultCurrency: parseEnum(raw.VITE_DEFAULT_CURRENCY, SUPPORTED_CURRENCIES, 'IDR'),
  defaultPalette: parseString(raw.VITE_DEFAULT_PALETTE, 'sunrise'),
  defaultColorMode: parseEnum(raw.VITE_DEFAULT_COLOR_MODE, COLOR_MODES, 'system'),
  features: {
    wallet: parseBoolean(raw.VITE_FEATURE_WALLET, true),
    chatbot: parseBoolean(raw.VITE_FEATURE_CHATBOT, true),
    providers: parseBoolean(raw.VITE_FEATURE_PROVIDERS, true),
    comingSoonServices: parseBoolean(raw.VITE_FEATURE_COMING_SOON_SERVICES, true),
  },
  isProd: Boolean(raw.PROD),
  isDev: Boolean(raw.DEV),
});

export type Env = ReturnType<typeof createEnv>;

export const env: Env = createEnv(import.meta.env);
