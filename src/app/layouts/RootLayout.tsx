import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { MobilePreferences, PreferenceControls } from '@/features/preferences';
import { ChatbotLauncher } from '@/features/support';
import { useScrollToHash } from '@/shared/hooks';
import { useLocaleSync, useTranslation } from '@/shared/i18n';
import { Footer, layoutMessages, Navbar } from '@/shared/layout';
import { useThemeSync } from '@/shared/theme';
import { PageLoader } from '@/app/components/PageLoader';

export const RootLayout = () => {
  useScrollToHash();
  useThemeSync();
  useLocaleSync();
  const t = useTranslation(layoutMessages);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:shadow-soft"
      >
        {t.skipToContent}
      </a>
      <Navbar actions={<PreferenceControls />} mobileActions={<MobilePreferences />} />
      <main id="main" className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ChatbotLauncher />
    </div>
  );
};
