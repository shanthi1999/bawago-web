import { motion } from 'framer-motion';
import { ArrowRight, Check, Globe2, ShieldCheck, Zap } from 'lucide-react';
import { paths, sectionIds } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { ButtonLink, Section, SectionHeading } from '@/shared/ui';
import { useTransactions } from '../hooks/useWallet';
import { walletMessages } from '../i18n';
import { BalanceCard } from './BalanceCard';
import { QuickActions } from './QuickActions';
import { TransactionRow } from './TransactionRow';
import { IN_VIEW_MARGIN } from '@/shared/constants';

const pointIcons = [ShieldCheck, Zap, Globe2];

const WalletPanel = () => {
  const { data } = useTransactions();
  const t = useTranslation(walletMessages);

  return (
    <div className="w-full max-w-[420px] space-y-3">
      <BalanceCard compact />
      <QuickActions bordered />
      <div className="rounded-3xl border border-line bg-surface px-5 py-2">
        <div className="flex items-center justify-between pt-3">
          <p className="text-sm font-semibold text-ink">{t.activity}</p>
          <span className="text-[13px] font-medium text-accent-500">{t.seeAll}</span>
        </div>
        <div className="divide-y divide-line">
          {(data ?? []).slice(0, 3).map((txn) => (
            <TransactionRow key={txn.id} transaction={txn} dense />
          ))}
        </div>
      </div>
    </div>
  );
};

export const WalletHighlight = () => {
  const t = useTranslation(walletMessages).highlight;

  return (
    <Section id={sectionIds.wallet} spacing="medium">
      <div className="grid items-center gap-14 overflow-hidden rounded-[2.5rem] bg-lavender p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: IN_VIEW_MARGIN }}
          transition={{ duration: 0.7 }}
          className="relative order-2 flex justify-center lg:order-1"
        >
          <div
            className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-200/60 blur-3xl"
            aria-hidden
          />
          <div className="relative w-full max-w-[420px]">
            <WalletPanel />
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -right-4 -top-8 hidden items-center gap-3 rounded-2xl bg-surface p-3 pr-5 shadow-lift sm:flex lg:-right-12"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white">
                <Check className="h-5 w-5" strokeWidth={3} aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{t.paymentSuccess}</p>
                <p className="text-xs text-ink-muted">BawaGo Ride · Rp 48.500</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
          <motion.ul variants={stagger()} {...inViewProps} className="mt-8 space-y-5">
            {t.points.map(({ title, text }, index) => {
              const Icon = pointIcons[index % pointIcons.length] ?? ShieldCheck;
              return (
                <motion.li key={title} variants={fadeUp} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-accent-500 shadow-soft">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{title}</p>
                    <p className="mt-0.5 text-[15px] text-ink-muted">{text}</p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink to={paths.wallet} size="lg">
              {t.open}
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink to={paths.wallet} variant="secondary" size="lg">
              {t.viewBalance}
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
};
