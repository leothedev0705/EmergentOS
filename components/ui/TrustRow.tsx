import { CheckCircle2, Lock, Activity, ShieldCheck } from 'lucide-react';

const map: Record<string, React.ComponentType<{ className?: string }>> = {
  check: CheckCircle2,
  lock: Lock,
  activity: Activity,
  shield: ShieldCheck,
};

export function TrustRow({ items }: { items: { label: string; icon: string }[] }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted">
      {items.map((i, idx) => {
        const Icon = map[i.icon] || CheckCircle2;
        return (
          <div key={idx} className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1">
            <Icon className="h-4 w-4 text-primary" aria-hidden />
            <span>{i.label}</span>
          </div>
        );
      })}
    </div>
  );
}



