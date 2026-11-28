import { render, screen } from '@testing-library/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { createTestQueryClient } from '@/test/utils';
import { routes } from './routes';

const renderRoute = (path: string) => {
  const router = createMemoryRouter(routes, {
    initialEntries: [path],
    future: { v7_relativeSplatPath: true },
  });
  return render(
    <HelmetProvider>
      <QueryClientProvider client={createTestQueryClient()}>
        <RouterProvider router={router} future={{ v7_startTransition: true }} />
      </QueryClientProvider>
    </HelmetProvider>,
  );
};

describe('routes', () => {
  it('renders the shared layout around pages', async () => {
    renderRoute('/does-not-exist');

    expect(await screen.findByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('renders the 404 page for unknown URLs', async () => {
    renderRoute('/does-not-exist');

    expect(
      await screen.findByRole('heading', { name: 'This road leads nowhere' }, { timeout: 3000 }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
  });

  it('renders the wallet page when the feature is enabled', async () => {
    renderRoute('/wallet');

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /Your money, across/ },
        { timeout: 3000 },
      ),
    ).toBeInTheDocument();
  });

  it('renders the login page', async () => {
    renderRoute('/login');

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Sign In to BawaGo' },
        { timeout: 3000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/');
  });

  it('sends Login and Join BawaGo Today to the login page', async () => {
    renderRoute('/');

    const [login] = await screen.findAllByRole('link', { name: 'Login' });
    expect(login).toHaveAttribute('href', '/login');

    const joinLinks = screen.getAllByRole('link', { name: 'Join BawaGo Today' });
    expect(joinLinks.length).toBeGreaterThan(0);
    joinLinks.forEach((link) => expect(link).toHaveAttribute('href', '/login'));
  });

  it('renders the opportunities board', async () => {
    renderRoute('/opportunities');

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'One Platform. Endless Opportunities.' },
        { timeout: 3000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Offer capacity/ })).toHaveAttribute('href', '/login');
  });

  it('renders the help center', async () => {
    renderRoute('/help');

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'How can we help you?' },
        { timeout: 3000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole('searchbox')).toBeInTheDocument();
  });

  it('renders the about page with the network map', async () => {
    renderRoute('/about');

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Connecting Needs Across the Globe' },
        { timeout: 3000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'BawaGo global network map' })).toBeInTheDocument();
    ['San Francisco', 'London', 'Dubai', 'Hyderabad', 'Singapore', 'Sydney'].forEach((city) =>
      expect(screen.getByText(city)).toBeInTheDocument(),
    );
    expect(screen.getByText('Active Node')).toBeInTheDocument();
  });

  it('points the About links at the about page', async () => {
    renderRoute('/');

    const links = await screen.findAllByRole('link', { name: 'About' });
    links.forEach((link) => expect(link).toHaveAttribute('href', '/about'));
  });

  it('renders a service detail page', async () => {
    renderRoute('/services/parcel');

    expect(await screen.findByRole('heading', { level: 1 }, { timeout: 3000 })).toBeInTheDocument();
    expect(await screen.findByText('Is my parcel protected?')).toBeInTheDocument();
  });
});
