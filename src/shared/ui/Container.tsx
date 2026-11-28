import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/lib';

export const Container = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('container', className)} {...props} />
);
