import { defineMessages, useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';

const AppleLogo = () => (
  <svg viewBox="0 0 384 512" className="h-6 w-6 fill-current" aria-hidden>
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
  </svg>
);

const PlayLogo = () => (
  <svg viewBox="0 0 512 512" className="h-6 w-6" aria-hidden>
    <path fill="#00d7fe" d="M48 32l232 224L48 480c-9-5-16-15-16-28V60c0-13 7-23 16-28z" />
    <path fill="#ffce00" d="M376 352l-96-96 96-96 88 50c26 15 26 47 0 62z" />
    <path fill="#ff3a44" d="M280 256L48 480c7 4 17 4 27-2l301-126z" />
    <path fill="#00f076" d="M280 256L376 160 75 34c-10-6-20-6-27-2z" />
  </svg>
);

const GalleryLogo = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
    <rect width="24" height="24" rx="6" fill="#c8102e" />
    <path
      d="M7 7.5v9M17 7.5v9M7 12h10"
      stroke="#fff"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

const messages = defineMessages(
  { apple: 'Download on the', play: 'Get it on', gallery: 'Explore it on' },
  { apple: 'Unduh di', play: 'Dapatkan di', gallery: 'Jelajahi di' },
);

interface StoreBadgesProps {
  className?: string;
  tone?: 'dark' | 'light';
}

export const StoreBadges = ({ className, tone = 'dark' }: StoreBadgesProps) => {
  const t = useTranslation(messages);
  const badges = [
    { logo: AppleLogo, top: t.apple, label: 'App Store' },
    { logo: PlayLogo, top: t.play, label: 'Google Play' },
    { logo: GalleryLogo, top: t.gallery, label: 'AppGallery' },
  ];

  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      {badges.map(({ logo: Logo, top, label }) => (
        <a
          key={label}
          href="#download"
          aria-label={`${top} ${label}`}
          className={cn(
            'flex h-12 items-center gap-2.5 rounded-xl px-4 transition-transform hover:-translate-y-0.5',
            tone === 'dark'
              ? 'bg-night text-white ring-1 ring-white/10'
              : 'bg-surface text-ink ring-1 ring-line',
          )}
        >
          <Logo />
          <span className="text-left leading-none">
            <span className="block text-[10px] font-medium opacity-70">{top}</span>
            <span className="mt-1 block text-[15px] font-semibold tracking-tight">{label}</span>
          </span>
        </a>
      ))}
    </div>
  );
};
