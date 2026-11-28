import type { ReactNode } from 'react';
import { cn } from '@/shared/lib';

interface PhoneFrameProps {
  children: ReactNode;
  className?: string;
}

export const PhoneFrame = ({ children, className }: PhoneFrameProps) => (
  <div
    className={cn(
      'relative w-[290px] rounded-[3rem] bg-gradient-to-b from-slate-700 to-slate-900 p-[10px] shadow-[0_50px_100px_-20px_rgba(7,15,43,0.6),inset_0_0_0_1px_rgba(255,255,255,0.12)]',
      className,
    )}
  >
    <div className="relative overflow-hidden rounded-[2.45rem] bg-surface">
      <div className="absolute left-1/2 top-2.5 z-20 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
      <div className="flex h-11 items-end justify-between px-7 pb-1 text-[11px] font-semibold text-ink">
        <span>9:41</span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-3.5 rounded-[3px] border border-ink/70" />
        </span>
      </div>
      {children}
    </div>
  </div>
);
