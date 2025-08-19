import type { Feature } from '@/types';
import { AnimatedCard } from '@/components/ui/AnimatedCard';
import { FeatureIcon } from '@/components/ui/FeatureIcon';

export function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <section>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {features.map((f) => (
          <AnimatedCard key={f.id}>
            <div className="mb-3 flex items-center gap-2 text-primary">
              <FeatureIcon id={f.id} />
              <span className="text-sm text-muted">Feature</span>
            </div>
            <h3 className="text-lg font-semibold text-primary-ink">{f.title}</h3>
            <p className="mt-1 text-sm text-gray-700">{f.description}</p>
          </AnimatedCard>
        ))}
      </div>
    </section>
  );
}


