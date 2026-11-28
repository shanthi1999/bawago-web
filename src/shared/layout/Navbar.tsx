import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { mainNav, paths, sectionIds } from '@/shared/config';
import { SCROLL_THRESHOLD_PX } from '@/shared/constants';
import { useScrolled } from '@/shared/hooks';
import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { Button, ButtonLink, Container, Logo } from '@/shared/ui';
import { layoutMessages } from './i18n';
import { MobileMenu } from './MobileMenu';

interface NavbarProps {
  actions?: ReactNode;
  mobileActions?: ReactNode;
}

export const Navbar = ({ actions, mobileActions }: NavbarProps) => {
  const t = useTranslation(layoutMessages);
  const scrolled = useScrolled(SCROLL_THRESHOLD_PX);
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => {
    const [path, anchor] = href.split('#');
    if (anchor) return pathname === (path || '/') && hash === `#${anchor}`;
    return path === '/' ? pathname === '/' && !hash : pathname.startsWith(path ?? '');
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'bg-surface/95 shadow-[0_1px_0_rgb(var(--line))] backdrop-blur-lg'
          : 'bg-transparent',
      )}
    >
      <Container className="flex h-[76px] items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {mainNav.map((item) => (
            <Link
              key={item.key}
              to={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cn(
                'relative whitespace-nowrap py-2 text-[15px] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:mx-auto after:h-0.5 after:w-0 after:rounded-full after:bg-accent-500 after:transition-all hover:text-ink',
                isActive(item.href) ? 'text-ink after:w-5' : 'text-ink-muted',
              )}
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {actions && <div className="hidden items-center gap-2 lg:flex">{actions}</div>}
          <ButtonLink
            to={paths.login}
            variant="secondary"
            size="md"
            className="hidden whitespace-nowrap sm:inline-flex"
          >
            {t.login}
          </ButtonLink>
          <ButtonLink
            to={`/#${sectionIds.download}`}
            size="md"
            className="hidden whitespace-nowrap xl:inline-flex"
          >
            {t.getApp}
          </ButtonLink>

          <Button
            variant="ghost"
            size="sm"
            className="h-10 w-10 px-0 text-ink lg:hidden"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <MobileMenu isActive={isActive} onClose={() => setOpen(false)} actions={mobileActions} />
        )}
      </AnimatePresence>
    </header>
  );
};
