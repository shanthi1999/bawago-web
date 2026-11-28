import {
  AboutSection,
  AppDownloadCta,
  Hero,
  ProvidersSection,
  WhyChooseSection,
} from '@/features/marketing';
import { ServicesSection } from '@/features/services';
import { SupportChannels } from '@/features/support';
import { WalletHighlight } from '@/features/wallet';
import { isEnabled } from '@/shared/config';
import { Seo } from '@/shared/ui';

const HomePage = () => (
  <>
    <Seo />
    <Hero />
    <ServicesSection />
    {isEnabled('wallet') && <WalletHighlight />}
    <AboutSection />
    <WhyChooseSection />
    <ProvidersSection />
    <SupportChannels />
    <AppDownloadCta />
  </>
);

export default HomePage;
