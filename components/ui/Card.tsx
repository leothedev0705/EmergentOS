import { PropsWithChildren } from 'react';
import { cn } from '@/lib/cn';

export function Card({ children, className = '', accent = false }: PropsWithChildren<{ className?: string; accent?: boolean }>) {
  return (
    <div
      className={cn(
        'rounded-2xl border bg-white p-6 shadow-soft-lg transition will-change-transform',
        'hover:-translate-y-0.5 hover:shadow-xl',
        accent ? 'border-primary/30' : 'border-gray-200',
        className,
      )}
    >
      {children}
    </div>
  );
}


