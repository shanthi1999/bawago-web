import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { authMessages, LoginCard } from '@/features/auth';
import { serviceRegistry } from '@/features/services';
import { SupportChannels } from '@/features/support';
import { paths } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, mountProps, stagger } from '@/shared/lib';
import { ButtonLink, Container, Seo } from '@/shared/ui';

const LoginPage = () => {
  const t = useTranslation(authMessages);

  return (
    <>
      <Seo title={t.seoTitle} description={t.seoDescription} path={paths.login} />
      <section className="relative overflow-hidden bg-lavender pb-16 pt-[76px] lg:pb-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-accent-100/70 blur-3xl" />
          <div className="absolute -left-32 bottom-0 h-[340px] w-[340px] rounded-full bg-brand-100 blur-3xl" />
        </div>

        <Container className="relative pt-8 lg:pt-12">
          <ButtonLink to={paths.home} variant="secondary" size="sm">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            {t.page.back}
          </ButtonLink>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <motion.div variants={stagger()} {...mountProps} className="hidden min-w-0 lg:block">
              <motion.h2
                variants={fadeUp}
                className="text-[2.5rem] font-semibold leading-[1.15] text-ink xl:text-[3rem]"
              >
                {t.page.heading}
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="mt-5 max-w-lg text-[17px] leading-relaxed text-ink-muted"
              >
                {t.page.description}
              </motion.p>
              <motion.div variants={fadeUp} className="mt-8">
                <p className="text-sm font-semibold text-ink">{t.page.servicesLabel}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {serviceRegistry.map(({ slug, name, icon: Icon }) => (
                    <li
                      key={slug}
                      className="inline-flex items-center gap-2 rounded-full bg-surface/80 px-3.5 py-2 text-[13px] font-medium text-ink ring-1 ring-line backdrop-blur"
                    >
                      <Icon className="h-4 w-4 text-accent-500" aria-hidden />
                      {name}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mx-auto flex w-full justify-center lg:justify-end"
            >
              <LoginCard />
            </motion.div>
          </div>
        </Container>
      </section>

      <SupportChannels />
    </>
  );
};

export default LoginPage;
