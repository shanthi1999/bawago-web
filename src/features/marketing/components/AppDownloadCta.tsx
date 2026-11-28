import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { sectionIds } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { Container, StoreBadges } from '@/shared/ui';
import { marketingMessages } from '../i18n';
import { HeroPhone } from './HeroPhone';

const QrCode = () => {
  const cells = Array.from({ length: 21 * 21 }, (_, index) => {
    const x = index % 21;
    const y = Math.floor(index / 21);
    const finder = (cx: number, cy: number) => x >= cx && x < cx + 7 && y >= cy && y < cy + 7;
    if (finder(0, 0) || finder(14, 0) || finder(0, 14)) {
      const lx = x % 14 === x ? x : x - 14;
      const ly = y % 14 === y ? y : y - 14;
      const edge = lx === 0 || lx === 6 || ly === 0 || ly === 6;
      const core = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
      return edge || core;
    }
    return (x * 7 + y * 13 + x * y) % 5 < 2;
  });
  return (
    <svg viewBox="0 0 21 21" className="h-full w-full" shapeRendering="crispEdges" aria-hidden>
      {cells.map((on, index) =>
        on ? (
          <rect
            key={index}
            x={index % 21}
            y={Math.floor(index / 21)}
            width="1"
            height="1"
            fill="#101828"
          />
        ) : null,
      )}
    </svg>
  );
};

export const AppDownloadCta = () => {
  const t = useTranslation(marketingMessages).download;

  return (
    <section id={sectionIds.download} className="scroll-mt-24 overflow-hidden bg-lavender">
      <Container className="grid items-center gap-12 pt-8 lg:grid-cols-[1fr_1fr] lg:pt-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="pb-12 lg:pb-24"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-500">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 text-[2rem] font-semibold leading-tight text-ink sm:text-[2.75rem]">
            {t.titleLead} <span className="text-accent-500">{t.titleAccent}</span>
          </h2>
          <ul className="mt-6 space-y-3">
            {t.perks.map((perk) => (
              <li key={perk} className="flex items-center gap-3 text-ink-muted">
                <CheckCircle2 className="h-5 w-5 text-accent-500" aria-hidden />
                {perk}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <StoreBadges />
            <div className="flex items-center gap-3">
              <div className="h-[72px] w-[72px] rounded-xl bg-white p-1.5 shadow-soft">
                <QrCode />
              </div>
              <p className="text-sm text-ink-muted">
                {t.scanLine1}
                <br />
                {t.scanLine2}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative flex h-[440px] justify-center lg:h-[520px]"
        >
          <div
            className="absolute bottom-0 left-1/2 h-[380px] w-[380px] -translate-x-1/2 translate-y-1/3 rounded-full bg-accent-500"
            aria-hidden
          />
          <div
            className="absolute bottom-0 left-1/2 h-[480px] w-[480px] -translate-x-1/2 translate-y-1/3 rounded-full border-2 border-dashed border-accent-300"
            aria-hidden
          />
          <HeroPhone className="relative -mb-24 self-end" />
        </motion.div>
      </Container>
    </section>
  );
};
