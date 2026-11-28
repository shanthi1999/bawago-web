import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';
import {
  ArrowRight,
  Clock3,
  Globe2,
  Mail,
  MessageSquareHeart,
  Phone,
  PhoneCall,
  type LucideIcon,
} from 'lucide-react';
import { sectionIds, site } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { cn, inViewProps, stagger } from '@/shared/lib';
import { useAccentColor } from '@/shared/theme';
import { Section, SectionHeading } from '@/shared/ui';
import { useChatbot } from '../store/chatbot.store';
import { supportMessages } from '../i18n';
import { ComplaintInfo } from './ComplaintInfo';
import { EASE_OUT_EXPO } from '@/shared/constants';

interface ChannelLine {
  icon: LucideIcon;
  text: string;
  strong?: boolean;
}

interface ChannelAction {
  label: string;
  icon: LucideIcon;
  href?: string;
  chat?: boolean;
  solid?: boolean;
}

interface Channel {
  icon: LucideIcon;
  iconMotion: string;
  tag: string;
  title: string;
  color: string;
  tint: string;
  lines?: ChannelLine[];
  text?: string;
  live?: string;
  meta: string;
  actions: ChannelAction[];
}

type SupportCopy = (typeof supportMessages)['en'];

const buildChannels = (t: SupportCopy, accent: string): Channel[] => [
  {
    icon: PhoneCall,
    iconMotion: 'motion-safe:group-hover:animate-ring',
    tag: t.phone.tag,
    title: t.phone.title,
    color: '#4552ea',
    tint: '#7c8cff',
    lines: [{ icon: Phone, text: site.contact.phoneDisplay, strong: true }],
    meta: t.hours,
    actions: [{ label: t.phone.call, icon: Phone, href: site.contact.phoneHref }],
  },
  {
    icon: Mail,
    iconMotion: 'motion-safe:group-hover:animate-tilt',
    tag: t.email.tag,
    title: t.email.title,
    color: accent,
    tint: `${accent}b3`,
    lines: [
      { icon: Mail, text: site.contact.email, strong: true },
      { icon: Globe2, text: 'www.bawago.com' },
    ],
    meta: t.email.meta,
    actions: [
      { label: t.email.send, icon: Mail, href: `mailto:${site.contact.email}`, solid: true },
      { label: t.email.visit, icon: Globe2, href: site.url },
    ],
  },
  {
    icon: MessageSquareHeart,
    iconMotion: 'motion-safe:group-hover:animate-hop',
    tag: t.chat.tag,
    title: t.chat.title,
    color: '#7c3aed',
    tint: '#b07bff',
    text: t.chat.text,
    live: t.chat.live,
    meta: '',
    actions: [{ label: t.chat.start, icon: ArrowRight, chat: true, solid: true }],
  },
];

const ease = EASE_OUT_EXPO;

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease, staggerChildren: 0.07, delayChildren: 0.15 },
  },
};

const innerVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

const iconVariants: Variants = {
  hidden: { opacity: 0, scale: 0.4, rotate: -20 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 320, damping: 16 },
  },
};

const ActionButton = ({
  action,
  color,
  onChat,
}: {
  action: ChannelAction;
  color: string;
  onChat: () => void;
}) => {
  const Icon = action.icon;
  const className = cn(
    'group/btn relative inline-flex h-10 flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl px-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    action.solid ? 'text-white hover:brightness-110' : 'hover:brightness-95',
  );
  const style: CSSProperties = action.solid
    ? { backgroundColor: color, boxShadow: `0 10px 20px -12px ${color}` }
    : { backgroundColor: `${color}12`, color };
  const content: ReactNode = (
    <>
      <span
        className={cn(
          'pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] motion-safe:group-hover/btn:animate-shine',
          action.solid ? 'bg-white/35' : 'bg-white/70',
        )}
        aria-hidden
      />
      {!action.chat && <Icon className="relative h-4 w-4" aria-hidden />}
      <span className="relative">{action.label}</span>
      {action.chat && (
        <Icon
          className="relative h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
          aria-hidden
        />
      )}
    </>
  );

  if (action.chat) {
    return (
      <button type="button" onClick={onChat} className={className} style={style}>
        {content}
      </button>
    );
  }
  const external = action.href?.startsWith('http');
  return (
    <a
      href={action.href}
      className={className}
      style={style}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {content}
    </a>
  );
};

const ChannelCard = ({
  channel,
  index,
  onChat,
}: {
  channel: Channel;
  index: number;
  onChat: () => void;
}) => {
  const Icon = channel.icon;
  const ref = useRef<HTMLElement>(null);

  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    node.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={ref}
      variants={cardVariants}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      onMouseMove={onMouseMove}
      className="group relative isolate flex flex-col overflow-hidden rounded-3xl bg-surface p-5 shadow-soft ring-1 ring-inset transition-shadow duration-300 hover:shadow-card sm:p-6 md:last:col-span-2 lg:last:col-span-1"
      style={{
        ['--tw-ring-color' as string]: `${channel.color}24`,
        backgroundImage: `linear-gradient(180deg, ${channel.color}14 0%, transparent 55%)`,
      }}
    >
      <span
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(260px circle at var(--spot-x, 50%) var(--spot-y, 0%), ${channel.color}1a, transparent 70%)`,
        }}
        aria-hidden
      />

      <motion.div variants={innerVariants} className="flex items-start justify-between gap-3">
        <motion.span variants={iconVariants} className="relative flex h-11 w-11">
          <span
            className="absolute inset-0 rounded-2xl motion-safe:animate-pulse-ring"
            style={{ backgroundColor: channel.color, animationDelay: `${index * 0.6}s` }}
            aria-hidden
          />
          <span
            className="relative flex h-11 w-11 items-center justify-center rounded-2xl text-white"
            style={{
              backgroundImage: `linear-gradient(135deg, ${channel.tint}, ${channel.color})`,
              boxShadow: `0 10px 20px -10px ${channel.color}`,
            }}
          >
            <Icon className={cn('h-5 w-5', channel.iconMotion)} strokeWidth={2} aria-hidden />
          </span>
        </motion.span>
        <span
          className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-transform duration-300 group-hover:scale-105"
          style={{ color: channel.color, backgroundColor: `${channel.color}14` }}
        >
          {channel.tag}
        </span>
      </motion.div>

      <motion.h3
        variants={innerVariants}
        className="mt-4 font-sans text-[15px] font-semibold tracking-normal text-ink"
      >
        {channel.title}
      </motion.h3>

      <motion.div variants={innerVariants} className="mt-2 space-y-1.5">
        {channel.lines?.map((line) => {
          const LineIcon = line.icon;
          return (
            <p
              key={line.text}
              className={cn(
                'flex items-center gap-2',
                line.strong
                  ? 'font-display text-lg font-semibold'
                  : 'text-sm font-semibold uppercase tracking-wide text-ink',
              )}
              style={line.strong ? { color: channel.color } : undefined}
            >
              <LineIcon
                className={line.strong ? 'h-4 w-4' : 'h-3.5 w-3.5'}
                style={{ color: channel.color }}
                aria-hidden
              />
              <span className="truncate">{line.text}</span>
            </p>
          );
        })}
        {channel.text && <p className="text-sm leading-relaxed text-ink-muted">{channel.text}</p>}
        {channel.live && (
          <p
            className="flex items-center gap-2 text-[13px] font-medium"
            style={{ color: channel.color }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {channel.live}
          </p>
        )}
        {channel.meta && (
          <p className="flex items-center gap-2 text-[13px] text-ink-muted">
            <Clock3 className="h-3.5 w-3.5" style={{ color: channel.color }} aria-hidden />
            {channel.meta}
          </p>
        )}
      </motion.div>

      <motion.div variants={innerVariants} className="mt-auto pt-5">
        <div className="relative flex gap-2 pt-4">
          <span
            className="absolute inset-x-0 top-0 border-t border-dashed border-line"
            aria-hidden
          />
          <span
            className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
            style={{ backgroundColor: `${channel.color}66` }}
            aria-hidden
          />
          {channel.actions.map((action) => (
            <ActionButton
              key={action.label}
              action={action}
              color={channel.color}
              onChat={onChat}
            />
          ))}
        </div>
      </motion.div>
    </motion.article>
  );
};

interface SupportChannelsProps {
  tone?: 'default' | 'cream' | 'lavender';
}

export const SupportChannels = ({ tone = 'cream' }: SupportChannelsProps) => {
  const openChat = useChatbot((state) => state.open);
  const t = useTranslation(supportMessages);
  const channels = buildChannels(t, useAccentColor());

  return (
    <Section id={sectionIds.support} tone={tone} spacing="medium">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />

      <motion.div
        variants={stagger(0.12)}
        {...inViewProps}
        className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {channels.map((channel, index) => (
          <ChannelCard key={index} channel={channel} index={index} onChat={openChat} />
        ))}
      </motion.div>

      <ComplaintInfo className="mt-4" />
    </Section>
  );
};
