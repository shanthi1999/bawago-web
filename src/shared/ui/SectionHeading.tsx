import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { cn, fadeUp, inViewProps } from '@/shared/lib';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  invert?: boolean;
  className?: string;
  link?: { label: string; to: string };
  action?: ReactNode;
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'left',
  invert = false,
  className,
  link,
  action,
}: SectionHeadingProps) => {
  const trailing =
    action ??
    (link && (
      <Link
        to={link.to}
        className="group inline-flex shrink-0 items-center gap-1 text-[15px] font-medium text-accent-500 hover:text-accent-600"
      >
        {link.label}
        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    ));

  return (
    <motion.div
      variants={fadeUp}
      {...inViewProps}
      className={cn(
        align === 'center'
          ? 'mx-auto max-w-2xl text-center'
          : 'flex flex-wrap items-end justify-between gap-x-10 gap-y-5',
        className,
      )}
    >
      <div className={cn(align === 'left' && 'max-w-2xl')}>
        {eyebrow && (
          <p
            className={cn(
              'mb-3 text-sm font-semibold uppercase tracking-[0.14em]',
              invert ? 'text-accent-300' : 'text-accent-500',
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            'text-[1.9rem] font-semibold leading-[1.15] sm:text-[2.5rem]',
            invert ? 'text-white' : 'text-ink',
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-4 text-base leading-relaxed sm:text-[17px]',
              invert ? 'text-white/70' : 'text-ink-muted',
            )}
          >
            {description}
          </p>
        )}
      </div>
      {align === 'left' && trailing}
    </motion.div>
  );
};
