import { motion } from 'framer-motion';
import { ChevronRight, Gift, Lock, QrCode, ShieldCheck, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppDownloadCta } from '@/features/marketing';
import { SupportChannels } from '@/features/support';
import { BalanceCard, QuickActions, TransactionList, walletMessages } from '@/features/wallet';
import { paths } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { Container, Section, SectionHeading, Seo } from '@/shared/ui';

const assuranceIcons = [ShieldCheck, Lock, QrCode, Smartphone];

const WalletPage = () => {
  const t = useTranslation(walletMessages).page;

  return (
    <>
      <Seo title={t.crumb} description={t.seoDescription} path={paths.wallet} />
      <section className="bg-lavender pb-20 pt-[76px]">
        <Container className="pt-10 lg:pt-14">
          <motion.div variants={stagger()} initial="hidden" animate="visible" className="max-w-2xl">
            <motion.nav
              variants={fadeUp}
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-sm text-ink-muted"
            >
              <Link to={paths.home} className="hover:text-ink">
                {t.home}
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              <span className="font-medium text-ink">{t.crumb}</span>
            </motion.nav>
            <motion.h1
              variants={fadeUp}
              className="mt-6 text-[2.5rem] font-semibold leading-tight text-ink sm:text-5xl"
            >
              {t.titleLead} <span className="text-accent-500">{t.titleAccent}</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-4 text-[17px] text-ink-muted">
              {t.description}
            </motion.p>
          </motion.div>

          <div className="mt-12 grid items-start gap-6 lg:grid-cols-[1fr_1.35fr]">
            <div className="space-y-4">
              <BalanceCard />
              <QuickActions bordered />
              <div className="flex items-center gap-4 rounded-3xl bg-accent-500 p-5 text-white">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
                  <Gift className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold">{t.rewardsTitle}</p>
                  <p className="text-sm text-white/80">{t.rewardsText}</p>
                </div>
              </div>
            </div>
            <TransactionList />
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeading align="center" eyebrow={t.howEyebrow} title={t.howTitle} />
        <motion.ol
          variants={stagger(0.1)}
          {...inViewProps}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {t.steps.map((step, index) => (
            <motion.li
              key={step.title}
              variants={fadeUp}
              className="rounded-3xl border border-line p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-500 font-display text-lg font-semibold text-white">
                {index + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-ink-muted">{step.text}</p>
            </motion.li>
          ))}
        </motion.ol>
        <motion.ul
          variants={stagger(0.06)}
          {...inViewProps}
          className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {t.assurances.map(({ title, text }, index) => {
            const Icon = assuranceIcons[index % assuranceIcons.length] ?? ShieldCheck;
            return (
              <motion.li key={title} variants={fadeUp} className="rounded-3xl bg-lavender p-6">
                <Icon className="h-7 w-7 text-brand-600" strokeWidth={1.8} aria-hidden />
                <h3 className="mt-4 font-sans text-base font-semibold tracking-normal text-ink">
                  {title}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">{text}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </Section>

      <SupportChannels />
      <AppDownloadCta />
    </>
  );
};

export default WalletPage;
