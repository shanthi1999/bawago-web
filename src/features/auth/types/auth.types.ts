export type AuthPurpose = 'login' | 'reactivate';

export interface Country {
  /** ISO 3166-1 alpha-2 code, or `ANY` for numbers entered without a country code. */
  id: string;
  dialCode: string;
  minDigits: number;
  maxDigits: number;
}

export interface OtpRequest {
  phone: string;
  purpose: AuthPurpose;
}

export interface OtpRequestResult {
  resendAfterSeconds: number;
}

export interface OtpVerification extends OtpRequest {
  code: string;
}

export interface OtpVerificationResult {
  verified: true;
}
