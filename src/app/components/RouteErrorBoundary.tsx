import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { ButtonLink } from '@/shared/ui';

export const RouteErrorBoundary = () => {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Unexpected error';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-600">
        Something broke
      </p>
      <h1 className="font-display text-3xl font-extrabold text-ink">We hit a bump on the road</h1>
      <p className="max-w-md text-ink-muted">{message}</p>
      <ButtonLink to="/" reloadDocument>
        Back to home
      </ButtonLink>
    </div>
  );
};
