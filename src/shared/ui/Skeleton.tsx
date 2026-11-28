import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/lib';

export const Skeleton = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('animate-pulse rounded-2xl bg-ink/10', className)} {...props} />
);
