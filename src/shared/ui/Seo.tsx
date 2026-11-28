import { Helmet } from 'react-helmet-async';
import { site } from '@/shared/config';

interface SeoProps {
  title?: string;
  description?: string;
  path?: string;
}

export const Seo = ({ title, description = site.description, path = '/' }: SeoProps) => {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`;
  const url = `${site.url}${path}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
};
