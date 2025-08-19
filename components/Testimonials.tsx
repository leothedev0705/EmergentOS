import type { Testimonial } from '@/types';

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section className="space-y-4">
      <h2>What advisors say</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((t: any, idx) => (
          <blockquote key={idx} className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-gray-800">“{t.text}”</p>
            <footer className="mt-3 text-sm text-gray-600">
              <span className="font-medium text-gray-900">{t.author}</span>
              {t.role ? ` — ${t.role}` : ''}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}


