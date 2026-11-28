import { createEnv, env, parseBoolean, parseEnum, parseNumber, parseUrl } from './env';

describe('env parsers', () => {
  it.each([
    ['true', true],
    ['1', true],
    ['YES', true],
    ['false', false],
    ['0', false],
    ['no', false],
  ])('parses boolean %s as %s', (value, expected) => {
    expect(parseBoolean(value, !expected)).toBe(expected);
  });

  it('falls back for unknown booleans', () => {
    expect(parseBoolean('maybe', true)).toBe(true);
    expect(parseBoolean(undefined, false)).toBe(false);
  });

  it('parses numbers within bounds only', () => {
    expect(parseNumber('2500', 0)).toBe(2500);
    expect(parseNumber('abc', 10)).toBe(10);
    expect(parseNumber('5', 1000, { min: 100 })).toBe(1000);
    expect(parseNumber('', 7)).toBe(7);
  });

  it('matches enum values case-insensitively', () => {
    expect(parseEnum('ID', ['en', 'id'] as const, 'en')).toBe('id');
    expect(parseEnum('fr', ['en', 'id'] as const, 'en')).toBe('en');
  });

  it('normalizes valid URLs and rejects invalid ones', () => {
    expect(parseUrl('https://api.example.com/v1/', 'x')).toBe('https://api.example.com/v1');
    expect(parseUrl('not a url', 'https://fallback.dev')).toBe('https://fallback.dev');
  });
});

describe('createEnv', () => {
  it('provides safe defaults when nothing is configured', () => {
    const result = createEnv({});
    expect(result).toMatchObject({
      appName: 'BawaGo',
      appEnv: 'development',
      apiBaseUrl: 'https://api.bawago.com',
      apiTimeoutMs: 15000,
      useMockApi: true,
      mockDelayMs: 350,
      defaultLocale: 'en',
      defaultCurrency: 'IDR',
      defaultPalette: 'sunrise',
      defaultColorMode: 'system',
      isProd: false,
    });
    expect(result.features).toEqual({
      wallet: true,
      chatbot: true,
      providers: true,
      comingSoonServices: true,
    });
  });

  it('reads configured values', () => {
    const result = createEnv({
      VITE_APP_NAME: 'BawaGo Staging',
      VITE_APP_ENV: 'staging',
      VITE_API_BASE_URL: 'https://staging-api.bawago.com/',
      VITE_API_TIMEOUT_MS: '8000',
      VITE_USE_MOCK_API: 'false',
      VITE_DEFAULT_LOCALE: 'id',
      VITE_DEFAULT_CURRENCY: 'USD',
      VITE_DEFAULT_COLOR_MODE: 'dark',
      VITE_FEATURE_WALLET: 'false',
    });
    expect(result).toMatchObject({
      appName: 'BawaGo Staging',
      appEnv: 'staging',
      apiBaseUrl: 'https://staging-api.bawago.com',
      apiTimeoutMs: 8000,
      useMockApi: false,
      defaultLocale: 'id',
      defaultCurrency: 'USD',
      defaultColorMode: 'dark',
    });
    expect(result.features.wallet).toBe(false);
  });

  it('ignores invalid values instead of crashing', () => {
    const result = createEnv({
      VITE_APP_ENV: 'qa',
      VITE_API_BASE_URL: 'api.bawago',
      VITE_API_TIMEOUT_MS: '10',
      VITE_DEFAULT_LOCALE: 'fr',
      VITE_DEFAULT_CURRENCY: 'XYZ',
    });
    expect(result).toMatchObject({
      appEnv: 'development',
      apiBaseUrl: 'https://api.bawago.com',
      apiTimeoutMs: 15000,
      defaultLocale: 'en',
      defaultCurrency: 'IDR',
    });
  });

  it('defaults to production for production builds', () => {
    expect(createEnv({ PROD: true }).appEnv).toBe('production');
  });

  it('loads the .env.test profile in the test runner', () => {
    expect(env.appEnv).toBe('test');
    expect(env.mockDelayMs).toBe(0);
  });
});
