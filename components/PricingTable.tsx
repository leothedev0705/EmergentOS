import type { PricingTier } from '@/types';

export function PricingTable({ tiers, highlight }: { tiers: PricingTier[]; highlight: PricingTier['tier'] }) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
      {tiers.map((plan) => {
        const isHighlight = plan.tier === highlight;
        return (
          <div
            key={plan.tier}
            className={
              `relative rounded-xl border bg-white p-6 shadow-sm ` +
              (isHighlight ? 'ring-2 ring-blue-600' : '')
            }
          >
            {isHighlight && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-3 py-1 text-xs font-medium text-white shadow-soft-lg">
                Most popular
              </div>
            )}
            <div className="text-lg font-semibold">{plan.tier}</div>
            {typeof plan.priceMonthlyINR === 'number' ? (
              <div className="mt-2 text-3xl font-semibold">₹{plan.priceMonthlyINR}<span className="text-base font-normal text-gray-600">/mo</span></div>
            ) : (
              <div className="mt-2 text-3xl font-semibold">Custom</div>
            )}
            <div className="mt-1 text-sm text-gray-600">Seats: {plan.seats}</div>
            <ul className="mt-4 list-disc pl-5 text-sm text-gray-700">
              {plan.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a href="/contact" className={`mt-6 inline-block rounded-md px-4 py-2 text-white shadow-soft-lg hover:bg-blue-700 ` + (isHighlight ? 'bg-blue-600' : 'bg-gray-900')}>
              {plan.cta}
            </a>
          </div>
        );
      })}
    </div>
  );
}



