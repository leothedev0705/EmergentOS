export function CTAStrip({ children }: { children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-gradient-accent p-8 text-center shadow-soft-lg">
      <div className="text-lg font-semibold text-primary-ink">{children}</div>
      <a href="/contact" className="mt-4 inline-block rounded-2xl bg-accent px-5 py-2.5 text-white shadow-soft-lg hover:bg-emerald-600">Start free trial</a>
    </section>
  );
}



