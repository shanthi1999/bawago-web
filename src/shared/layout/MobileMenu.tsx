import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Phone } from 'lucide-react';
import { mainNav, paths, sectionIds, site } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { ButtonLink, Container } from '@/shared/ui';
import { layoutMessages } from './i18n';

interface MobileMenuProps {
  isActive: (href: string) => boolean;
  onClose: () => void;
  actions?: ReactNode;
}

export const MobileMenu = ({ isActive, onClose, actions }: MobileMenuProps) => {
  const t = useTranslation(layoutMessages);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 top-[76px] bg-night/30 backdrop-blur-[2px] lg:hidden"
        aria-hidden
      />
      <motion.div
        id="mobile-menu"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
        className="relative max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-surface pb-6 shadow-lift lg:hidden"
      >
        <Container>
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-line">
            {mainNav.map((item) => (
              <Link
                key={item.key}
                to={item.href}
                className={cn(
                  'flex items-center justify-between py-4 text-base font-medium',
                  isActive(item.href) ? 'text-accent-500' : 'text-ink',
                )}
              >
                {t.nav[item.key]}
                <ChevronRight className="h-4 w-4 text-ink-subtle" aria-hidden />
              </Link>
            ))}
          </nav>
          {actions && (
            <div className="mt-2 rounded-2xl bg-lavender p-3">
              <p className="mb-2.5 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                {t.preferences}
              </p>
              {actions}
            </div>
          )}
          <ButtonLink to={paths.login} variant="secondary" size="lg" className="mt-4 w-full">
            {t.login}
          </ButtonLink>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <ButtonLink
              to={`/#${sectionIds.providers}`}
              variant="outline"
              size="lg"
              className="px-4"
            >
              {t.partner}
            </ButtonLink>
            <ButtonLink to={`/#${sectionIds.download}`} size="lg" className="px-4">
              {t.getApp}
            </ButtonLink>
          </div>
          <a
            href={site.contact.phoneHref}
            className="mt-4 flex items-center justify-center gap-2 text-sm text-ink-muted"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {site.contact.phoneDisplay}
          </a>
        </Container>
      </motion.div>
    </>
  );
};
