import { useId } from 'react';
import type { Locale } from '@/shared/i18n';
import { cn } from '@/shared/lib';

const UnitedKingdom = () => {
  const id = `flag${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const frame = `${id}-frame`;
  const diagonals = `${id}-diagonals`;
  return (
    <svg viewBox="0 0 60 30" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <clipPath id={frame}>
        <path d="M0 0v30h60V0z" />
      </clipPath>
      <clipPath id={diagonals}>
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <g clipPath={`url(#${frame})`}>
        <path d="M0 0v30h60V0z" fill="#012169" />
        <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
        <path
          d="M0 0l60 30m0-30L0 30"
          clipPath={`url(#${diagonals})`}
          stroke="#C8102E"
          strokeWidth="4"
        />
        <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
};

const Indonesia = () => (
  <svg viewBox="0 0 3 2" className="h-full w-full" preserveAspectRatio="none">
    <rect width="3" height="1" fill="#E70011" />
    <rect y="1" width="3" height="1" fill="#fff" />
  </svg>
);

const flags: Record<Locale, () => JSX.Element> = {
  en: UnitedKingdom,
  id: Indonesia,
};

interface FlagProps {
  locale: Locale;
  className?: string;
}

export const Flag = ({ locale, className }: FlagProps) => {
  const Svg = flags[locale];
  return (
    <span
      className={cn(
        'inline-flex shrink-0 overflow-hidden rounded-[4px] shadow-[0_0_0_1px_rgb(0_0_0/0.08)]',
        className,
      )}
      aria-hidden
    >
      <Svg />
    </span>
  );
};
