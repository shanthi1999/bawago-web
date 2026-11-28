import { Link } from 'react-router-dom';
import { cn } from '@/shared/lib';

interface LogoProps {
  invert?: boolean;
  className?: string;
}

export const Logo = ({ invert = false, className }: LogoProps) => (
  <Link to="/" aria-label="BawaGo home" className={cn('flex items-center gap-2', className)}>
    <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
      <circle cx="20" cy="20" r="20" className="fill-accent-500" />
      <path
        d="M13 11h8.5a6 6 0 0 1 3 11.2A6.6 6.6 0 0 1 21.6 29H13z"
        fill="none"
        stroke="#fff"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <circle cx="29" cy="28.5" r="3" fill="#fff" />
    </svg>
    <span className="flex flex-col leading-none">
      <span
        className={cn(
          'font-display text-[1.45rem] font-semibold tracking-[-0.03em]',
          invert ? 'text-white' : 'text-ink',
        )}
      >
        Bawa<span className="text-accent-500">Go</span>
      </span>
      <span
        className={cn(
          'mt-0.5 font-display text-[0.5rem] font-semibold uppercase tracking-[0.22em]',
          invert ? 'text-white/70' : 'text-accent-500',
        )}
      >
        Intermediary Platform
      </span>
    </span>
  </Link>
);
