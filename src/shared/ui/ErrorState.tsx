import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export const ErrorState = ({
  title = 'Something went wrong',
  message = 'We could not load this content. Please try again.',
  onRetry,
}: ErrorStateProps) => (
  <div
    role="alert"
    className="flex flex-col items-center gap-3 rounded-3xl border border-red-100 bg-red-50/60 p-10 text-center"
  >
    <AlertTriangle className="h-8 w-8 text-red-500" aria-hidden />
    <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
    <p className="max-w-md text-sm text-ink-muted">{message}</p>
    {onRetry && (
      <Button variant="secondary" size="sm" onClick={onRetry}>
        Try again
      </Button>
    )}
  </div>
);
