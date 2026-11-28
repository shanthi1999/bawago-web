export const paths = {
  home: '/',
  services: '/services',
  service: (slug: string) => `/services/${slug}`,
  wallet: '/wallet',
  login: '/login',
  opportunities: '/opportunities',
  help: '/help',
  about: '/about',
} as const;

export const sectionIds = {
  services: 'services',
  wallet: 'wallet',
  about: 'about',
  trust: 'trust',
  providers: 'providers',
  support: 'support',
  download: 'download',
} as const;
