import { paths, sectionIds } from '@/shared/config/paths';

export type MainNavKey = 'home' | 'services' | 'wallet' | 'partners' | 'about' | 'help';

export type FooterGroupKey = 'customer' | 'explore' | 'services';

export type FooterLinkKey =
  | 'helpCenter'
  | 'purchase'
  | 'tracking'
  | 'policy'
  | 'disputes'
  | 'faq'
  | 'about'
  | 'principles'
  | 'partnerProgram'
  | 'community'
  | 'terms'
  | 'privacy'
  | 'press';

export interface NavItem<Key extends string = string> {
  key: Key;
  href: string;
}

const section = (id: string) => `${paths.home}#${id}`;

export const mainNav: NavItem<MainNavKey>[] = [
  { key: 'home', href: paths.home },
  { key: 'services', href: section(sectionIds.services) },
  { key: 'wallet', href: paths.wallet },
  { key: 'partners', href: section(sectionIds.providers) },
  { key: 'about', href: paths.about },
  { key: 'help', href: paths.help },
];

export const footerNav: {
  key: Exclude<FooterGroupKey, 'services'>;
  items: NavItem<FooterLinkKey>[];
}[] = [
  {
    key: 'customer',
    items: [
      { key: 'helpCenter', href: paths.help },
      { key: 'purchase', href: section(sectionIds.services) },
      { key: 'tracking', href: section(sectionIds.trust) },
      { key: 'policy', href: section(sectionIds.support) },
      { key: 'disputes', href: section(sectionIds.support) },
      { key: 'faq', href: section(sectionIds.support) },
    ],
  },
  {
    key: 'explore',
    items: [
      { key: 'about', href: paths.about },
      { key: 'principles', href: `${paths.about}#principles` },
      { key: 'partnerProgram', href: section(sectionIds.providers) },
      { key: 'community', href: `${paths.about}#network` },
      { key: 'terms', href: section(sectionIds.support) },
      { key: 'privacy', href: section(sectionIds.support) },
      { key: 'press', href: section(sectionIds.support) },
    ],
  },
];

export const footerServices: NavItem[] = [
  { key: 'BawaGo Ride', href: paths.service('ride') },
  { key: 'BawaGo Parcel', href: paths.service('parcel') },
  { key: 'BawaGo Cargo', href: paths.service('cargo') },
  { key: 'BawaGo Baggage', href: paths.service('baggage') },
  { key: 'BawaGo Home Food', href: paths.service('home-food') },
  { key: 'BawaGo Host', href: paths.service('host') },
  { key: 'BawaGo Wish', href: paths.service('wish') },
  { key: 'BawaGo Fresh', href: paths.service('fresh') },
  { key: 'BawaGo Help', href: paths.service('help') },
];
