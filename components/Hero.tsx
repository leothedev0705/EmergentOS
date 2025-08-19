type Props = {
  headline: string;
  subhead: string;
  primaryCta: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  trust?: string;
  inverted?: boolean;
};

export function Hero({ headline, subhead, primaryCta, secondaryCta, trust, inverted = false }: Props) {
  return (
    <section className="text-center">
      <h1 className={inverted ? 'text-white' : undefined}>{headline}</h1>
      <p className={`mx-auto mt-3 max-w-2xl ${inverted ? 'text-white/80' : ''}`}>{subhead}</p>
      <div className="mt-6 flex justify-center gap-3">
        <a href={primaryCta.href} className={`rounded-2xl px-5 py-2.5 shadow-soft-lg ${inverted ? 'bg-white text-primary-ink hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
          {primaryCta.label}
        </a>
        {secondaryCta ? (
          <a href={secondaryCta.href} className={`rounded-2xl px-5 py-2.5 ring-1 ring-inset ${inverted ? 'text-white ring-white/30 hover:bg-white/10' : 'text-blue-700 ring-blue-200 hover:bg-blue-50'}`}>
            {secondaryCta.label}
          </a>
        ) : null}
      </div>
      {trust ? <div className={`mt-6 text-sm ${inverted ? 'text-white/70' : 'text-gray-600'}`}>{trust}</div> : null}
    </section>
  );
}



