import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { footerNav, footerServices, site } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { Container, Logo, StoreBadges } from '@/shared/ui';
import { layoutMessages } from './i18n';

const linkClass = 'transition-colors hover:text-accent-400';

export const Footer = () => {
  const t = useTranslation(layoutMessages).footer;
  const credits = [
    { role: t.credits.powered, company: site.credits[0].company },
    { role: t.credits.supported, company: site.credits[1].company },
    { role: t.credits.operated, company: site.credits[2].company },
  ];

  return (
    <footer className="bg-brand-950 text-white/60">
      <Container className="grid gap-12 pb-14 pt-20 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.9fr]">
        <div className="space-y-6">
          <Logo invert />
          <p className="max-w-xs text-[15px] leading-relaxed">{t.description}</p>
          <div>
            <p className="mb-3 text-sm font-medium text-white">{t.download}</p>
            <StoreBadges tone="light" />
          </div>
        </div>

        {footerNav.map((group) => (
          <div key={group.key}>
            <h3 className="mb-5 text-base font-medium text-white">{t.groups[group.key]}</h3>
            <ul className="space-y-3 text-[15px]">
              {group.items.map((item) => (
                <li key={item.key}>
                  <Link to={item.href} className={linkClass}>
                    {t.links[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="mb-5 text-base font-medium text-white">{t.groups.services}</h3>
          <ul className="space-y-3 text-[15px]">
            {footerServices.map((item) => (
              <li key={item.key}>
                <Link to={item.href} className={linkClass}>
                  {item.key}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container>
        <div className="grid gap-5 border-y border-white/10 py-7 text-sm md:grid-cols-3">
          <p className="flex gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" aria-hidden />
            <span>
              {site.address.office}, {site.address.street}, {site.address.city},{' '}
              {site.address.country}
            </span>
          </p>
          <a
            href={site.contact.phoneHref}
            className="flex gap-3 hover:text-white md:justify-center"
          >
            <Phone className="h-4 w-4 shrink-0 text-accent-400" aria-hidden />
            {site.contact.phoneDisplay}
          </a>
          <a
            href={`mailto:${site.contact.email}`}
            className="flex gap-3 hover:text-white md:justify-end"
          >
            <Mail className="h-4 w-4 shrink-0 text-accent-400" aria-hidden />
            {site.contact.email}
          </a>
        </div>
      </Container>

      <Container className="flex flex-col gap-3 py-7 pr-20 text-[13px] text-white/45 lg:flex-row lg:items-center lg:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {site.name}.{' '}
          <span className="text-white/70">{site.motto}</span>
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[11px] uppercase tracking-wider">
          {credits.map((credit) => (
            <li key={credit.company}>
              {credit.role} <span className="font-semibold text-white/75">{credit.company}</span>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
};
