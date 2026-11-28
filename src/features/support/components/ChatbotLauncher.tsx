import { AnimatePresence, motion } from 'framer-motion';
import { Bot, MessageCircle, Phone, X } from 'lucide-react';
import { isEnabled, site } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { useChatbot } from '../store/chatbot.store';
import { supportMessages } from '../i18n';

export const ChatbotLauncher = () => {
  const { isOpen, toggle, close } = useChatbot();
  const t = useTranslation(supportMessages).chatbot;

  if (!isEnabled('chatbot')) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label={t.dialog}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-3xl border border-line bg-surface shadow-lift"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-accent-500 to-accent-600 px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                  <Bot className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold">CLEO & BawaBot</p>
                  <p className="flex items-center gap-1.5 text-xs text-white/80">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    {t.online}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label={t.close}
                className="rounded-full p-1.5 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4 p-5">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-lavender px-4 py-3 text-sm text-ink">
                {t.greeting}
              </div>
              <div className="flex flex-wrap gap-2">
                {t.quickReplies.map((reply) => (
                  <button
                    key={reply}
                    type="button"
                    className="rounded-full border border-accent-200 px-3 py-1.5 text-xs font-medium text-accent-600 transition-colors hover:bg-accent-50"
                  >
                    {reply}
                  </button>
                ))}
              </div>
              <a
                href={site.contact.phoneHref}
                className="flex items-center justify-center gap-2 rounded-xl bg-lavender py-2.5 text-xs font-medium text-ink-muted hover:text-ink"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden />
                {t.human} {site.contact.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={toggle}
        aria-label={isOpen ? t.close : t.open}
        aria-expanded={isOpen}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-500 text-white shadow-orange transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
};
