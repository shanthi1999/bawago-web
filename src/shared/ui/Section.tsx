import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/lib';
import { Container } from './Container';

type Tone = 'default' | 'lavender' | 'cream' | 'dark';
type Spacing = 'default' | 'medium';

const tones: Record<Tone, string> = {
  default: 'bg-canvas',
  lavender: 'bg-lavender',
  cream: 'bg-cream',
  dark: 'bg-brand-950 text-white',
};

const spacings: Record<Spacing, string> = {
  default: 'py-20 lg:py-28',
  medium: 'py-8 lg:py-10',
};

interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: Tone;
  spacing?: Spacing;
  containerClassName?: string;
}

export const Section = ({
  tone = 'default',
  spacing = 'default',
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) => (
  <section
    className={cn('relative scroll-mt-24', spacings[spacing], tones[tone], className)}
    {...props}
  >
    <Container className={cn('relative', containerClassName)}>{children}</Container>
  </section>
);
