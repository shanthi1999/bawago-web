import { CheckCircle2 } from 'lucide-react';
import { paths } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { ButtonLink, StoreBadges } from '@/shared/ui';
import { authMessages } from '../i18n';

export const VerifiedStep = () => {
  const t = useTranslation(authMessages).done;

  return (
    <div className="flex flex-col items-start gap-5">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500">
        <CheckCircle2 className="h-7 w-7" aria-hidden />
      </span>
      <StoreBadges tone="light" />
      <ButtonLink to={paths.home} variant="secondary" size="lg" className="w-full">
        {t.home}
      </ButtonLink>
    </div>
  );
};
