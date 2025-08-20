import * as React from 'react';
import { cn } from '@/lib/cn';

export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label ref={ref} className={cn('text-sm font-medium text-primary-ink', className)} {...props} />
));
Label.displayName = 'Label';

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'mt-1 w-full rounded-xl border px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
      className,
    )}
    {...props}
  />
));
Input.displayName = 'Input';

export function Form({ children, onSubmit }: { children: React.ReactNode; onSubmit?: React.FormEventHandler<HTMLFormElement> }) {
  return <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border bg-white p-6">{children}</form>;
}

export function FormItem({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-1.5">{children}</div>;
}

export function FormMessage({ children }: { children?: React.ReactNode }) {
  if (!children) return null;
  return <p className="text-sm text-red-600">{children}</p>;
}

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'mt-1 w-full min-h-[100px] rounded-xl border px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
      className,
    )}
    {...props}
  />
));
Textarea.displayName = 'Textarea';
