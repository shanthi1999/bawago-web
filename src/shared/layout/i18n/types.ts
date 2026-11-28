import type { FooterGroupKey, FooterLinkKey, MainNavKey } from '@/shared/config';

export interface LayoutMessages {
  skipToContent: string;
  nav: Record<MainNavKey, string>;
  partner: string;
  getApp: string;
  login: string;
  openMenu: string;
  closeMenu: string;
  preferences: string;
  footer: {
    description: string;
    download: string;
    groups: Record<FooterGroupKey, string>;
    links: Record<FooterLinkKey, string>;
    credits: { powered: string; supported: string; operated: string };
  };
}
