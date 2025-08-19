"use client";

import { motion, useReducedMotion } from 'framer-motion';
import { Card } from '@/components/ui/Card';

export function AnimatedCard({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const initial = reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 };
  const animate = reduced ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 };
  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <Card accent>{children}</Card>
    </motion.div>
  );
}


