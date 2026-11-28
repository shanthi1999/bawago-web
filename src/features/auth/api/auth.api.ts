import { env } from '@/shared/config';
import { API_ENDPOINTS } from '@/shared/constants';
import { httpClient, mockResponse } from '@/shared/lib';
import { RESEND_AFTER_SECONDS } from '../data/countries';
import type {
  OtpRequest,
  OtpRequestResult,
  OtpVerification,
  OtpVerificationResult,
} from '../types/auth.types';

export const authApi = {
  requestOtp: (payload: OtpRequest): Promise<OtpRequestResult> =>
    env.useMockApi
      ? mockResponse({ resendAfterSeconds: RESEND_AFTER_SECONDS })
      : httpClient.post<OtpRequestResult>(API_ENDPOINTS.authRequestOtp, payload),

  // The mock accepts any well-formed code; the real API rejects bad codes with a 4xx.
  verifyOtp: (payload: OtpVerification): Promise<OtpVerificationResult> =>
    env.useMockApi
      ? mockResponse({ verified: true as const })
      : httpClient.post<OtpVerificationResult>(API_ENDPOINTS.authVerifyOtp, payload),
};
