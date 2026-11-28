import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { paths, sectionIds } from '@/shared/config';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { useTranslation } from '@/shared/i18n';
import { useAccentColor } from '@/shared/theme';
import { ButtonLink, Section, SectionHeading } from '@/shared/ui';
import { accentColor, whyChooseVisuals } from '../data/content';
import { marketingMessages } from '../i18n';
import { IN_VIEW_MARGIN } from '@/shared/constants';

export const WhyChooseSection = () => {
  const t = useTranslation(marketingMessages).why;
  const accent = useAccentColor();

  return (
    <Section id={sectionIds.trust} spacing="medium">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: IN_VIEW_MARGIN }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto grid w-full max-w-lg grid-cols-2 gap-4"
        >
          <img
            src="/images/team.jpg"
            alt={t.teamAlt}
            loading="lazy"
            className="arch col-span-1 row-span-2 h-full w-full object-cover"
          />
          <img
            src="/images/cook.jpg"
            alt={t.kitchenAlt}
            loading="lazy"
            className="aspect-square w-full rounded-3xl object-cover"
          />
          <div className="flex flex-col justify-center rounded-3xl bg-accent-500 p-6 text-white">
            <ShieldCheck className="h-8 w-8" aria-hidden />
            <p className="mt-4 font-display text-2xl font-semibold leading-tight">{t.safety}</p>
            <p className="mt-1 text-sm text-white/80">{t.safetyNote}</p>
          </div>
        </motion.div>

        <div>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
          <motion.ul
            variants={stagger(0.08)}
            {...inViewProps}
            className="mt-10 grid gap-6 sm:grid-cols-2"
          >
            {t.items.map(({ title, description }, index) => {
              const visual = whyChooseVisuals[index] ?? whyChooseVisuals[0];
              const Icon = visual?.icon ?? ShieldCheck;
              const color = visual?.color === accentColor ? accent : (visual?.color ?? accent);
              return (
                <motion.li key={index} variants={fadeUp}>
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: `${color}14`, color }}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{description}</p>
                </motion.li>
              );
            })}
          </motion.ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink to={paths.login} size="lg">
              {t.join}
            </ButtonLink>
            <ButtonLink to={`/#${sectionIds.providers}`} variant="secondary" size="lg">
              {t.partner}
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
};
