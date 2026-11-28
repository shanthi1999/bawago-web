export const APP_ENVIRONMENTS = ['development', 'staging', 'production', 'test'] as const;

export type AppEnvironment = (typeof APP_ENVIRONMENTS)[number];
