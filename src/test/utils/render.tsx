import type { ReactElement, ReactNode } from 'react';
import { render, renderHook, type RenderOptions } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { useLocaleStore, type Locale } from '@/shared/i18n';

interface ProviderOptions {
  route?: string;
  locale?: Locale;
  queryClient?: QueryClient;
}

export const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity }, mutations: { retry: false } },
  });

const createWrapper = ({
  route = '/',
  queryClient,
}: Required<Pick<ProviderOptions, 'queryClient'>> & ProviderOptions) =>
  function TestProviders({ children }: { children: ReactNode }) {
    return (
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <MemoryRouter
            initialEntries={[route]}
            future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
          >
            {children}
          </MemoryRouter>
        </QueryClientProvider>
      </HelmetProvider>
    );
  };

export const renderWithProviders = (
  ui: ReactElement,
  {
    route,
    locale,
    queryClient = createTestQueryClient(),
    ...options
  }: ProviderOptions & Omit<RenderOptions, 'wrapper'> = {},
) => {
  if (locale) useLocaleStore.setState({ locale });
  const user = userEvent.setup();
  return {
    user,
    queryClient,
    ...render(ui, { wrapper: createWrapper({ route, queryClient }), ...options }),
  };
};

export const renderHookWithProviders = <Result,>(
  hook: () => Result,
  { route, locale, queryClient = createTestQueryClient() }: ProviderOptions = {},
) => {
  if (locale) useLocaleStore.setState({ locale });
  return { queryClient, ...renderHook(hook, { wrapper: createWrapper({ route, queryClient }) }) };
};
