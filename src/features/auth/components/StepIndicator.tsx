import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { authMessages } from '../i18n';

interface StepIndicatorProps {
  current: number;
  total: number;
}

export const StepIndicator = ({ current, total }: StepIndicatorProps) => {
  const t = useTranslation(authMessages);
  const label = t.step.replace('{current}', String(current)).replace('{total}', String(total));

  return (
    <div className="flex items-center gap-1.5">
      <span className="sr-only">{label}</span>
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          aria-hidden
          className={cn(
            'h-1.5 rounded-full transition-all duration-300',
            index + 1 === current ? 'w-8 bg-accent-500' : 'w-1.5 bg-line',
          )}
        />
      ))}
    </div>
  );
};
