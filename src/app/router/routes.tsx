import { lazy } from 'react';
import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { RootLayout } from '@/app/layouts/RootLayout';
import { RouteErrorBoundary } from '@/app/components/RouteErrorBoundary';
import { isEnabled } from '@/shared/config';
import HomePage from '@/pages/home/HomePage';

const ServiceDetailPage = lazy(() => import('@/pages/service-detail/ServiceDetailPage'));
const WalletPage = lazy(() => import('@/pages/wallet/WalletPage'));
const LoginPage = lazy(() => import('@/pages/login/LoginPage'));
const OpportunitiesPage = lazy(() => import('@/pages/opportunities/OpportunitiesPage'));
const HelpPage = lazy(() => import('@/pages/help/HelpPage'));
const AboutPage = lazy(() => import('@/pages/about/AboutPage'));
const NotFoundPage = lazy(() => import('@/pages/not-found/NotFoundPage'));

const featureRoutes: RouteObject[] = [
  ...(isEnabled('wallet') ? [{ path: 'wallet', element: <WalletPage /> }] : []),
];

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'services/:slug', element: <ServiceDetailPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'opportunities', element: <OpportunitiesPage /> },
      { path: 'help', element: <HelpPage /> },
      { path: 'about', element: <AboutPage /> },
      ...featureRoutes,
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes, {
  future: { v7_relativeSplatPath: true },
});
