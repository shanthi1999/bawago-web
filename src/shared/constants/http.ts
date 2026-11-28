export const HTTP_STATUS = {
  ok: 200,
  badRequest: 400,
  unauthorized: 401,
  forbidden: 403,
  notFound: 404,
  timeout: 408,
  serverError: 500,
} as const;

export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
} as const;

export const API_ENDPOINTS = {
  services: '/services',
  service: (slug: string) => `/services/${slug}`,
  walletSummary: '/wallet/summary',
  walletTransactions: '/wallet/transactions',
  authRequestOtp: '/auth/otp/request',
  authVerifyOtp: '/auth/otp/verify',
} as const;
