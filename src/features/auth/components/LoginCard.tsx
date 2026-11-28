import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { EASE_OUT_EXPO, HTTP_STATUS } from '@/shared/constants';
import { useTranslation } from '@/shared/i18n';
import { HttpError } from '@/shared/lib';
import { defaultCountry, findCountry } from '../data/countries';
import { useRequestOtp, useVerifyOtp } from '../hooks/useAuth';
import { useCountdown } from '../hooks/useCountdown';
import { authMessages } from '../i18n';
import { maskPhone, toE164, validatePhone, type PhoneError } from '../lib/phone';
import type { AuthPurpose } from '../types/auth.types';
import { OtpStep } from './OtpStep';
import { PhoneStep } from './PhoneStep';
import { StepIndicator } from './StepIndicator';
import { VerifiedStep } from './VerifiedStep';

type Step = 'phone' | 'otp' | 'done';

const TOTAL_STEPS = 2;
const REJECTED_CODE_STATUSES: readonly number[] = [
  HTTP_STATUS.badRequest,
  HTTP_STATUS.unauthorized,
];

export const LoginCard = () => {
  const t = useTranslation(authMessages);
  const [purpose, setPurpose] = useState<AuthPurpose>('login');
  const [step, setStep] = useState<Step>('phone');
  const [countryId, setCountryId] = useState(defaultCountry.id);
  const [number, setNumber] = useState('');
  const [numberError, setNumberError] = useState<PhoneError | null>(null);
  const resend = useCountdown();
  const requestOtp = useRequestOtp();
  const verifyOtp = useVerifyOtp();

  const country = findCountry(countryId);
  const phone = toE164(country, number);
  const maskedPhone = maskPhone(country, number);
  const mode = t.modes[purpose];

  const sendOtp = (onSent?: () => void) =>
    requestOtp.mutate(
      { phone, purpose },
      {
        onSuccess: ({ resendAfterSeconds }) => {
          resend.start(resendAfterSeconds);
          onSent?.();
        },
      },
    );

  const submitPhone = () => {
    const error = validatePhone(country, number);
    setNumberError(error);
    if (!error) sendOtp(() => setStep('otp'));
  };

  const verifyCode = (code: string) =>
    verifyOtp.mutate({ phone, code, purpose }, { onSuccess: () => setStep('done') });

  const changeNumber = () => {
    requestOtp.reset();
    verifyOtp.reset();
    setStep('phone');
  };

  const switchPurpose = () => {
    requestOtp.reset();
    setNumberError(null);
    setPurpose((current) => (current === 'login' ? 'reactivate' : 'login'));
  };

  const verifyError =
    verifyOtp.error instanceof HttpError && REJECTED_CODE_STATUSES.includes(verifyOtp.error.status)
      ? t.errors.invalidCode
      : verifyOtp.isError || requestOtp.isError
        ? t.errors.generic
        : null;

  const header =
    step === 'phone'
      ? { badge: mode.badge, title: mode.title, subtitle: mode.subtitle }
      : step === 'otp'
        ? {
            badge: mode.badge,
            title: t.otp.title,
            subtitle: t.otp.subtitle.replace('{phone}', maskedPhone),
          }
        : {
            badge: t.done.badge,
            title: t.done.title,
            subtitle: t.done.text.replace('{phone}', maskedPhone),
          };

  return (
    <div className="w-full max-w-xl rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-line sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-600">
          <Sparkles className="h-3.5 w-3.5" aria-hidden />
          {header.badge}
        </span>
        <StepIndicator current={step === 'phone' ? 1 : TOTAL_STEPS} total={TOTAL_STEPS} />
      </div>

      <h1 className="mt-6 text-[2rem] font-semibold leading-tight text-ink sm:text-[2.25rem]">
        {header.title}
      </h1>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{header.subtitle}</p>

      <motion.div
        key={step}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
        className="mt-6"
      >
        {step === 'phone' && (
          <PhoneStep
            purpose={purpose}
            countryId={countryId}
            onCountryChange={(id) => {
              setCountryId(id);
              setNumberError(null);
            }}
            number={number}
            onNumberChange={(value) => {
              setNumber(value);
              setNumberError(null);
            }}
            error={numberError}
            requestFailed={requestOtp.isError}
            pending={requestOtp.isPending}
            onSubmit={submitPhone}
          />
        )}
        {step === 'otp' && (
          <OtpStep
            resendIn={resend.seconds}
            verifying={verifyOtp.isPending}
            resending={requestOtp.isPending}
            error={verifyError}
            onVerify={verifyCode}
            onResend={() => sendOtp()}
            onChangeNumber={changeNumber}
          />
        )}
        {step === 'done' && <VerifiedStep />}
      </motion.div>

      <div className="mt-6 space-y-3 border-t border-line pt-5 text-center text-sm">
        {step === 'phone' && (
          <p className="text-ink-muted">
            {t.switchMode[purpose].prompt}{' '}
            <button
              type="button"
              onClick={switchPurpose}
              className="font-semibold text-accent-600 transition-colors hover:text-accent-700"
            >
              {t.switchMode[purpose].action}
            </button>
          </p>
        )}
        <p className="flex items-center justify-center gap-2 text-xs font-medium text-ink-subtle">
          <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden />
          {t.secure}
        </p>
      </div>
    </div>
  );
};
