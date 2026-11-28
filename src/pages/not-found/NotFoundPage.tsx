import { Compass } from 'lucide-react';
import { paths } from '@/shared/config';
import { ButtonLink, Container, Seo } from '@/shared/ui';

const NotFoundPage = () => (
  <>
    <Seo title="Page not found" />
    <Container className="flex min-h-[70vh] flex-col items-center justify-center pb-20 pt-32 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-50 text-accent-500">
        <Compass className="h-8 w-8" aria-hidden />
      </span>
      <p className="mt-6 font-display text-6xl font-extrabold text-ink">404</p>
      <h1 className="mt-2 font-display text-2xl font-bold text-ink">This road leads nowhere</h1>
      <p className="mt-3 max-w-md text-ink-muted">
        The page you are looking for has moved or does not exist. Let us get you back on track.
      </p>
      <ButtonLink to={paths.home} className="mt-8">
        Back to home
      </ButtonLink>
    </Container>
  </>
);

export default NotFoundPage;
