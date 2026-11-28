import { motion } from 'framer-motion';
import { Mail, MessageCircle, PhoneCall } from 'lucide-react';
import { site } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, inViewProps } from '@/shared/lib';
import { Container } from '@/shared/ui';
import { helpMessages } from '../i18n';

const channelClass =
  'group flex items-center gap-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-inset ring-white/10 transition-colors hover:bg-white/10';

export const HelpAssistance = () => {
  const t = useTranslation(helpMessages).assistance;

  return (
    <Container className="pb-20 lg:pb-28">
      <motion.div
        variants={fadeUp}
        {...inViewProps}
        className="relative grid gap-10 overflow-hidden rounded-[2rem] bg-brand-950 p-8 text-white sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:p-14"
      >
        <div
          className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl"
          aria-hidden
        />

        <div className="relative">
          <h2 className="font-display text-[1.9rem] font-semibold leading-tight sm:text-[2.25rem]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70">{t.text}</p>
          <p className="mt-6 inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-sm text-white/70">
            {t.hours}
          </p>
        </div>

        <ul className="relative grid content-start gap-3">
          <li>
            <a href={site.contact.phoneHref} className={channelClass}>
              <PhoneCall className="h-5 w-5 shrink-0 text-accent-300" aria-hidden />
              <span className="font-semibold">{t.call}</span>
              <span className="ml-auto text-sm text-white/60">{site.contact.phoneDisplay}</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${site.contact.email}`} className={channelClass}>
              <Mail className="h-5 w-5 shrink-0 text-accent-300" aria-hidden />
              <span className="font-semibold">{t.email}</span>
              <span className="ml-auto truncate text-sm text-white/60">{site.contact.email}</span>
            </a>
          </li>
          <li>
            <a href={site.contact.whatsappHref} className={channelClass}>
              <MessageCircle className="h-5 w-5 shrink-0 text-accent-300" aria-hidden />
              <span className="min-w-0">
                <span className="block font-semibold">{t.chat}</span>
                <span className="mt-0.5 block text-sm text-white/60">{t.chatText}</span>
              </span>
            </a>
          </li>
        </ul>
      </motion.div>
    </Container>
  );
};
