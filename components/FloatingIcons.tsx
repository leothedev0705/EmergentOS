"use client";

import { useEffect, useRef } from 'react';

const ICONS = ['💳','📈','🔒','🌍','⚡','💬','📄','🏦','🪙','📱'];

export function FloatingIcons() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const children = Array.from(node.children) as HTMLElement[];
    children.forEach((el, i) => {
      el.animate(
        [ { transform: 'translateY(0px)' }, { transform: 'translateY(-10px)' }, { transform: 'translateY(0px)' } ],
        { duration: 3000 + i * 200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' },
      );
    });
  }, []);
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 select-none">
      <div className="relative mx-auto max-w-7xl">
        <div className="absolute -top-6 left-4 flex gap-4 opacity-60">
          {ICONS.slice(0,5).map((i, idx) => (
            <span key={idx} className="glass-card px-2 py-1 text-sm text-white">{i}</span>
          ))}
        </div>
        <div className="absolute -top-6 right-4 flex gap-4 opacity-60">
          {ICONS.slice(5).map((i, idx) => (
            <span key={idx} className="glass-card px-2 py-1 text-sm text-white">{i}</span>
          ))}
        </div>
      </div>
    </div>
  );
}


