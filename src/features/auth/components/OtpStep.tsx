import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { Button } from '@/shared/ui';
import { OTP_LENGTH } from '../data/countries';
import { authMessages } from '../i18n';
import { digitsOnly } from '../lib/phone';

interface OtpStepProps {
  resendIn: number;
  verifying: boolean;
  resending: boolean;
  error: string | null;
  onVerify: (code: string) => void;
  onResend: () => void;
  onChangeNumber: () => void;
}

export const OtpStep = ({
  resendIn,
  verifying,
  resending,
  error,
  onVerify,
  onResend,
  onChangeNumber,
}: OtpStepProps) => {
  const t = useTranslation(authMessages).otp;
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [code, setCode] = useState('');
  const [incomplete, setIncomplete] = useState(false);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const message = incomplete ? t.incomplete : error;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (verifying) return;
    if (code.length !== OTP_LENGTH) {
      setIncomplete(true);
      return;
    }
    onVerify(code);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor={inputId} className="block text-sm font-semibold text-ink">
        {t.label}
      </label>
      <input
        ref={inputRef}
        id={inputId}
        name="otp"
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={OTP_LENGTH}
        value={code}
        onChange={(event) => {
          setCode(digitsOnly(event.target.value).slice(0, OTP_LENGTH));
          setIncomplete(false);
        }}
        placeholder={'•'.repeat(OTP_LENGTH)}
        aria-invalid={message ? true : undefined}
        aria-describedby={message ? errorId : undefined}
        className={cn(
          'mt-2 h-14 w-full rounded-2xl bg-surface px-4 text-center font-display text-2xl font-semibold tracking-[0.5em] text-ink ring-1 transition placeholder:text-ink-subtle focus:outline-none focus:ring-2',
          message ? 'ring-red-500 focus:ring-red-500' : 'ring-line focus:ring-accent-400',
        )}
      />

      {message && (
        <p id={errorId} role="alert" className="mt-2 text-sm text-red-500">
          {message}
        </p>
      )}

      <Button type="submit" size="lg" disabled={verifying} className="mt-5 w-full">
        {t.submit}
        {verifying ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          <ArrowRight className="h-4 w-4" aria-hidden />
        )}
      </Button>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <button
          type="button"
          onClick={onChangeNumber}
          className="font-semibold text-ink-muted transition-colors hover:text-ink"
        >
          {t.changeNumber}
        </button>
        <button
          type="button"
          onClick={onResend}
          disabled={resendIn > 0 || resending}
          className="font-semibold text-accent-600 transition-colors hover:text-accent-700 disabled:cursor-not-allowed disabled:text-ink-subtle"
        >
          {resendIn > 0 ? t.resendIn.replace('{seconds}', String(resendIn)) : t.resend}
        </button>
      </div>
    </form>
  );
};
