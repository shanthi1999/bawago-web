import { Navigate, useParams } from 'react-router-dom';
import { AppDownloadCta } from '@/features/marketing';
import {
  HowItWorks,
  RelatedServices,
  ServiceFaq,
  ServiceHero,
  ServiceOfferings,
  useService,
} from '@/features/services';
import { paths } from '@/shared/config';
import { Container, ErrorState, Seo, Skeleton } from '@/shared/ui';

const ServiceDetailPage = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const { data: service, isPending, isError, refetch } = useService(slug);

  if (isPending) {
    return (
      <Container className="grid gap-10 pb-20 pt-36 lg:grid-cols-2">
        <div className="space-y-5">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-6 w-3/4" />
        </div>
        <Skeleton className="arch aspect-[4/5] w-full max-w-md" />
      </Container>
    );
  }

  if (isError) {
    return (
      <Container className="pb-20 pt-40">
        <ErrorState onRetry={() => refetch()} />
      </Container>
    );
  }

  if (!service) return <Navigate to="/404" replace />;
  if (service.href) return <Navigate to={service.href} replace />;

  return (
    <>
      <Seo title={service.name} description={service.summary} path={paths.service(service.slug)} />
      <ServiceHero service={service} />
      <ServiceOfferings service={service} />
      <HowItWorks service={service} />
      <ServiceFaq service={service} />
      <RelatedServices currentSlug={service.slug} />
      <AppDownloadCta />
    </>
  );
};

export default ServiceDetailPage;
