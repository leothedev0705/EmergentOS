"use client";

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { cn } from '@/lib/cn';

export const Accordion = AccordionPrimitive.Root;

export const AccordionItem = ({ className, ...props }: AccordionPrimitive.AccordionItemProps) => (
  <AccordionPrimitive.Item className={cn('border-b', className)} {...props} />
);

export const AccordionTrigger = ({ className, children, ...props }: AccordionPrimitive.AccordionTriggerProps) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      className={cn(
        'flex flex-1 items-center justify-between py-4 text-left text-base font-medium transition hover:text-primary-ink focus-visible:outline-none focus-visible:ring-2',
        className,
      )}
      {...props}
    >
      {children}
      <span aria-hidden className="ml-2 rotate-0 transition-data-[state=open]:rotate-180">▾</span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
);

export const AccordionContent = ({ className, children, ...props }: AccordionPrimitive.AccordionContentProps) => (
  <AccordionPrimitive.Content className={cn('pb-4 text-sm text-gray-700', className)} {...props}>
    {children}
  </AccordionPrimitive.Content>
);



