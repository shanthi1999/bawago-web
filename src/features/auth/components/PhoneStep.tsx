import { useId, type FormEvent } from 'react';
import { ArrowRight, Loader2, Phone } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { Button } from '@/shared/ui';
import { findCountry } from '../data/countries';
import { authMessages } from '../i18n';
import { describeDigits, digitsOnly, type PhoneError } from '../lib/phone';
import type { AuthPurpose } from '../types/auth.types';
import { CountrySelect } from './CountrySelect';

interface PhoneStepProps {
  purpose: AuthPurpose;
  countryId: string;
  onCountryChange: (id: string) => void;
  number: string;
  onNumberChange: (value: string) => void;
  error: PhoneError | null;
  requestFailed: boolean;
  pending: boolean;
  onSubmit: () => void;
}

export const PhoneStep = ({
  purpose,
  countryId,
  onCountryChange,
  number,
  onNumberChange,
  error,
  requestFailed,
  pending,
  onSubmit,
}: PhoneStepProps) => {
  const t = useTranslation(authMessages);
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const country = findCountry(countryId);

  const message =
    error === 'required'
      ? t.phone.required
      : error === 'invalid'
        ? t.phone.invalid.replace('{digits}', describeDigits(country))
        : requestFailed
          ? t.errors.generic
          : null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!pending) onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor={inputId} className="block text-sm font-semibold text-ink">
        {t.phone.label} <span aria-hidden>*</span>
      </label>

      <div
        className={cn(
          'mt-2 flex items-stretch rounded-2xl bg-surface ring-1 transition focus-within:ring-2',
          error
            ? 'ring-red-500 focus-within:ring-red-500'
            : 'ring-line focus-within:ring-accent-400',
        )}
      >
        <CountrySelect value={countryId} onChange={onCountryChange} />
        <div className="flex min-w-0 flex-1 items-center gap-3 px-4">
          <Phone className="h-4 w-4 shrink-0 text-ink-subtle" aria-hidden />
          <input
            id={inputId}
            name="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            required
            value={number}
            onChange={(event) => onNumberChange(digitsOnly(event.target.value))}
            placeholder={t.phone.placeholder}
            aria-invalid={error ? true : undefined}
            aria-describedby={message ? errorId : undefined}
            className="h-14 w-full min-w-0 bg-transparent text-[15px] text-ink placeholder:text-ink-subtle focus:outline-none"
          />
        </div>
      </div>

      {message && (
        <p id={errorId} role="alert" className="mt-2 text-sm text-red-500">
          {message}
        </p>
      )}

      <Button type="submit" size="lg" disabled={pending} className="mt-5 w-full">
        {t.modes[purpose].submit}
        {pending ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          <ArrowRight className="h-4 w-4" aria-hidden />
        )}
      </Button>
    </form>
  );
};
