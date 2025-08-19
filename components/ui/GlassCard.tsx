"use client";

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
  animate?: boolean;
};

export function GlassCard({ children, className, light = false, animate = true }: GlassCardProps) {
  const prefersReducedMotion = useReducedMotion();
  
  const baseClasses = cn(
    'rounded-2xl backdrop-blur shadow-soft-lg',
    light ? 'border border-border/20 bg-white/80' : 'border border-white/10 bg-white/5',
    className
  );
  
  if (!animate || prefersReducedMotion) {
    return <div className={baseClasses}>{children}</div>;
  }
  
  return (
    <motion.div
      className={baseClasses}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -100px 0px' }}
      transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
