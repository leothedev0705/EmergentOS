import type { FAQ as FAQType } from '@/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export function FAQ({ items }: { items: FAQType[] }) {
  return (
    <section className="space-y-4">
      <h2>FAQs</h2>
      <div className="rounded-2xl border bg-white p-2">
        <Accordion type="single" collapsible>
          {items.map((qa, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`}>
              <AccordionTrigger>{(qa as any).q}</AccordionTrigger>
              <AccordionContent>{(qa as any).a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}


