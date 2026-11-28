import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, mountProps, stagger } from '@/shared/lib';
import { Container } from '@/shared/ui';
import { aboutMessages } from '../i18n';

export const AboutHero = () => {
  const t = useTranslation(aboutMessages).hero;

  return (
    <section className="relative overflow-hidden bg-lavender pb-16 pt-[76px] lg:pb-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-40 left-1/2 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-accent-100/70 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-[320px] w-[320px] rounded-full bg-brand-100 blur-3xl" />
      </div>

      <Container className="relative pt-10 lg:pt-14">
        <motion.div variants={stagger()} {...mountProps} className="mx-auto max-w-3xl text-center">
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-accent-100 bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-600 backdrop-blur"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden />
            {t.badge}
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-6 text-[2.4rem] font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-[3.4rem]"
          >
            {t.title}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-muted"
          >
            {t.description}
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
};
