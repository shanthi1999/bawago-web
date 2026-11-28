import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/shared/lib';
import { EASE_OUT_EXPO } from '@/shared/constants';

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  icon?: ReactNode;
  badge?: string;
}

interface SelectProps<T extends string> {
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  ariaLabel: string;
  renderTrigger: (selected: SelectOption<T> | undefined, open: boolean) => ReactNode;
  align?: 'start' | 'end';
  heading?: string;
  className?: string;
  triggerClassName?: string;
  menuClassName?: string;
}

export function Select<T extends string>({
  value,
  options,
  onChange,
  ariaLabel,
  renderTrigger,
  align = 'start',
  heading,
  className,
  triggerClassName,
  menuClassName,
}: SelectProps<T>) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const openMenu = () => {
    setActive(selectedIndex);
    setOpen(true);
  };

  const commit = (index: number) => {
    const option = options[index];
    if (option) onChange(option.value);
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (open) setActive((index) => Math.min(options.length - 1, index + 1));
        else openMenu();
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (open) setActive((index) => Math.max(0, index - 1));
        else openMenu();
        break;
      case 'Home':
        if (open) {
          event.preventDefault();
          setActive(0);
        }
        break;
      case 'End':
        if (open) {
          event.preventDefault();
          setActive(options.length - 1);
        }
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (open) commit(active);
        else openMenu();
        break;
      case 'Escape':
      case 'Tab':
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        aria-label={`${ariaLabel}: ${selected?.label ?? ''}`}
        aria-activedescendant={open ? `${id}-option-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onKeyDown}
        className={cn('w-full text-left focus-visible:outline-none', triggerClassName)}
      >
        {renderTrigger(selected, open)}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
            className={cn(
              'absolute top-[calc(100%+12px)] z-50 w-[19rem] origin-top overflow-hidden rounded-3xl bg-surface shadow-lift ring-1 ring-line',
              align === 'end' ? 'right-0' : 'left-0',
              menuClassName,
            )}
          >
            {heading && (
              <p className="border-b border-line px-5 pb-2.5 pt-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                {heading}
              </p>
            )}
            <ul
              ref={listRef}
              id={`${id}-listbox`}
              role="listbox"
              aria-label={ariaLabel}
              className="no-scrollbar max-h-[22rem] overflow-y-auto p-2"
            >
              {options.map((option, index) => {
                const isSelected = option.value === value;
                const isActive = index === active;
                return (
                  <li
                    key={option.value}
                    id={`${id}-option-${index}`}
                    data-index={index}
                    role="option"
                    aria-selected={isSelected}
                    onPointerEnter={() => setActive(index)}
                    onPointerDown={(event) => event.preventDefault()}
                    onClick={() => commit(index)}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors',
                      isActive && 'bg-lavender',
                    )}
                  >
                    {option.icon}
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          'flex items-center gap-2 text-sm font-semibold',
                          isSelected ? 'text-accent-600' : 'text-ink',
                        )}
                      >
                        {option.label}
                        {option.badge && (
                          <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700">
                            {option.badge}
                          </span>
                        )}
                      </span>
                      {option.description && (
                        <span className="mt-0.5 block truncate text-xs text-ink-subtle">
                          {option.description}
                        </span>
                      )}
                    </span>
                    <Check
                      className={cn(
                        'h-4 w-4 shrink-0 text-accent-500 transition-opacity',
                        isSelected ? 'opacity-100' : 'opacity-0',
                      )}
                      aria-hidden
                    />
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
