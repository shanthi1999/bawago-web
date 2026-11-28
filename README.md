# BawaGo Web

Production-grade React template for [BawaGo](https://www.bawago.com), a multi-service platform connecting needs with available resources: rides, parcels, cargo, baggage space, home food, stays, farm produce, community helpers and a unified wallet.

## Tech stack

| Concern      | Choice                                            |
| ------------ | ------------------------------------------------- |
| Framework    | React 18, TypeScript (strict), Vite 5             |
| Styling      | Tailwind CSS with CSS-variable design tokens      |
| Theming      | 8 brand palettes, custom accent, light/dark/auto  |
| i18n         | English and Bahasa Indonesia, typed dictionaries  |
| Routing      | React Router 6 data router, lazy routes           |
| Server state | TanStack Query                                    |
| Client state | Zustand (persisted preferences)                   |
| Motion       | Framer Motion (respects `prefers-reduced-motion`) |
| SEO          | react-helmet-async                                |
| Quality      | ESLint layer rules, Prettier, Vitest, RTL, v8     |

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

| Script                  | Purpose                                   |
| ----------------------- | ----------------------------------------- |
| `npm run dev`           | Start the dev server                      |
| `npm run build`         | Typecheck and build for production        |
| `npm run preview`       | Preview the production build              |
| `npm run lint`          | Lint all files                            |
| `npm run typecheck`     | TypeScript check                          |
| `npm run test`          | Run the test suite once                   |
| `npm run test:watch`    | Run tests in watch mode                   |
| `npm run test:coverage` | Run tests with coverage thresholds        |
| `npm run format`        | Format with Prettier                      |
| `npm run validate`      | Typecheck, lint, test and build (CI gate) |

## Environment

Every variable is optional. Values are parsed and validated in `src/shared/config/env.ts`. Invalid values fall back to safe defaults instead of crashing the app.

| Variable                            | Default                  | Description                                                 |
| ----------------------------------- | ------------------------ | ----------------------------------------------------------- |
| `VITE_APP_NAME`                     | `BawaGo`                 | Brand name used in SEO tags                                 |
| `VITE_APP_ENV`                      | `development`            | `development`, `staging`, `production`, `test`              |
| `VITE_APP_URL`                      | `http://localhost:5173`  | Public site URL                                             |
| `VITE_API_BASE_URL`                 | `https://api.bawago.com` | Backend base URL                                            |
| `VITE_API_TIMEOUT_MS`               | `15000`                  | Request timeout (1000 to 120000)                            |
| `VITE_USE_MOCK_API`                 | `true`                   | Serve mock data instead of the backend                      |
| `VITE_MOCK_DELAY_MS`                | `350`                    | Simulated latency for mock responses                        |
| `VITE_DEFAULT_LOCALE`               | `en`                     | `en` or `id`, used when the browser language is unsupported |
| `VITE_DEFAULT_CURRENCY`             | `IDR`                    | `IDR`, `USD`, `SGD` or `MYR`                                |
| `VITE_DEFAULT_PALETTE`              | `sunrise`                | Initial brand palette id                                    |
| `VITE_DEFAULT_COLOR_MODE`           | `dark`                   | `light`, `dark` or `system`                                 |
| `VITE_FEATURE_WALLET`               | `true`                   | Wallet route and sections                                   |
| `VITE_FEATURE_CHATBOT`              | `true`                   | Floating support chatbot                                    |
| `VITE_FEATURE_PROVIDERS`            | `true`                   | Provider recruitment section                                |
| `VITE_FEATURE_COMING_SOON_SERVICES` | `true`                   | Show services that are not live yet                         |

Env files per mode: `.env.development`, `.env.production` and `.env.test` are committed. Put secrets and personal overrides in `.env.local`, which is git-ignored.

## Architecture

```mermaid
flowchart TB
  app["app: providers, query client, router, layouts"] --> pages["pages: route composition"]
  pages --> features["features: services, wallet, support, marketing, preferences"]
  features --> shared["shared: ui, layout, theme, i18n, lib, config, hooks"]
  shared --> constants["shared/constants: zero-dependency values"]
```

Dependencies only flow downward. These rules are enforced by ESLint (`no-restricted-imports`):

- `shared/` never imports from `features/`, `pages/` or `app/`.
- `features/` never import from `pages/` or `app/`.
- Features talk to each other only through their public `index.ts`, never through deep paths.

### Data flow

```mermaid
flowchart LR
  Component --> Hook["feature hook (useServices)"]
  Hook --> Query[TanStack Query cache]
  Query --> Api["feature api (services.api.ts)"]
  Api --> Http["shared httpClient (timeout, typed errors)"]
  Api --> Mock["feature mocks (VITE_USE_MOCK_API=true)"]
```

Components never know where data comes from. Switching from mock data to the real backend means setting `VITE_USE_MOCK_API=false`. Endpoints live in `shared/constants/http.ts`.

## Folder structure

```
src/
  app/
    components/          PageLoader, RouteErrorBoundary
    layouts/             RootLayout
    providers/           AppProviders, queryClient
    router/              route table (+ tests)
  pages/                 thin route components composing feature sections
    home/  service-detail/  wallet/  not-found/
  features/
    <feature>/
      api/               data access (mock or HTTP)
      components/        UI for this domain (+ colocated tests)
      data/              static domain data (registries, icon maps)
      hooks/             React Query hooks and view logic
      i18n/              en.ts, id.ts, types.ts, index.ts
      lib/               pure helpers and style tokens
      mocks/             mock API payloads
      store/             Zustand stores
      types/             domain types
      index.ts           public API of the feature
  shared/
    config/              env parsing, feature flags, site info, paths, navigation
    constants/           storage keys, locales, theme, query, http, ui constants
    hooks/               generic hooks (useDismiss, useScrolled, ...)
    i18n/                locale store, defineMessages, useTranslation
    layout/              Navbar, MobileMenu, Footer (+ i18n)
    lib/                 cn, Intl formatters, httpClient, motion presets
    theme/               palettes, color scale generator, theme store
    types/               shared types
    ui/                  design system primitives
  styles/                global CSS and Tailwind layers
  test/
    mocks/               browser API mocks (matchMedia, IntersectionObserver)
    utils/               renderWithProviders, renderHookWithProviders, store reset
    setup.ts             global test setup
    i18n.parity.test.ts  checks every translation exists in both languages
```

A feature only creates the folders it needs, but always uses these names.

## Constants vs config

- `shared/constants/` holds values that never change between environments, such as storage keys, supported locales, color modes, query timings and API endpoints. It has no imports, so every layer can use it.
- `shared/config/` holds values that can change per deployment or business decision, such as env, feature flags, site contact details and navigation.

## Theming and dark mode

Each palette defines an accent colour. `shared/theme/color.ts` generates a 50 to 950 scale for light and dark modes and writes it to CSS variables, so every `accent-*` Tailwind class follows the selected palette. Users can choose a preset, pick any custom hex in the Color Studio, and switch between light, dark and auto modes. Preferences are persisted under `STORAGE_KEYS.theme`.

## Internationalisation

Each feature owns its copy in `i18n/en.ts` and `i18n/id.ts`, typed by a shared interface in `i18n/types.ts`. A missing key is a compile error, and `src/test/i18n.parity.test.ts` checks that both languages have the same structure and no empty strings. Components read copy with `useTranslation(featureMessages)`. Service content is localized through an overlay (`services/i18n/content.id.ts`).

## Testing

Tests are colocated next to the code they cover (`*.test.ts(x)`). `src/test/setup.ts` installs browser mocks, disables animations, and resets every store, `localStorage` and the `<html>` attributes after each test.

```tsx
const { user } = renderWithProviders(<LanguageMenu />, { locale: 'id', route: '/' });
await user.click(screen.getByRole('button', { name: /Bahasa/ }));
```

Coverage thresholds are enforced in `vite.config.ts` (80% lines and statements).

## How to add a new service vertical

Add one entry to `src/features/services/data/registry.ts` and its Indonesian copy to `src/features/services/i18n/content.id.ts`. The service card, the `/services/<slug>` route, the detail page, related services and SEO tags are generated automatically. The parity test fails if the translation is missing.

## How to add a new feature domain

1. Create `src/features/<name>/` using the standard folder names above.
2. Add `i18n/types.ts`, `en.ts`, `id.ts`, and export `<name>Messages` from `i18n/index.ts`.
3. Expose only what other layers need from `index.ts`.
4. Add a page in `src/pages/<name>/` and register it in `src/app/router/routes.tsx`.
5. Add the path to `shared/config/paths.ts`, and optionally a `VITE_FEATURE_*` flag.
6. Add the dictionary to `src/test/i18n.parity.test.ts`.

## Deployment

Deployed on Vercel. `vercel.json` rewrites all routes to `index.html` for client-side routing. Set environment variables in the Vercel project settings, using the same names as `.env.example`.
