type KPIBag = {
  aumHandled: string | number;
  avgOnboardingTimeHours: number;
  advisorsServed: number;
};

export function KPIStats({ aumHandled, avgOnboardingTimeHours, advisorsServed }: KPIBag) {
  const items: { label: string; value: string }[] = [
    { label: 'AUM handled', value: typeof aumHandled === 'number' ? `${aumHandled}` : aumHandled },
    { label: 'Avg. onboarding time', value: `${avgOnboardingTimeHours} hrs` },
    { label: 'Advisors served', value: `${advisorsServed.toLocaleString()}` },
  ];

  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl border bg-white p-6 shadow-sm">
          <div className="text-3xl font-semibold">{item.value}</div>
          <div className="mt-1 text-sm text-gray-600">{item.label}</div>
        </div>
      ))}
    </section>
  );
}


