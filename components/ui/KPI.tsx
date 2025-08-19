"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

type KPIProps = {
  value: number | string;
  label: string;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  animate?: boolean;
};

export function KPI({
  value,
  label,
  suffix = '',
  prefix = '',
  duration = 1500,
  className,
  animate = true,
}: KPIProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  
  // If value is a string, we can't animate it
  const isString = typeof value === 'string';
  const numericValue = isString ? 0 : value;
  
  useEffect(() => {
    if (isString || !animate || prefersReducedMotion || hasAnimated) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          const startTime = performance.now();
          const endValue = numericValue;
          
          const updateValue = (timestamp: number) => {
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out)
            const eased = 1 - Math.pow(1 - progress, 3);
            
            setDisplayValue(Math.floor(eased * endValue));
            
            if (progress < 1) {
              requestAnimationFrame(updateValue);
            } else {
              setHasAnimated(true);
              observer.disconnect();
            }
          };
          
          requestAnimationFrame(updateValue);
        }
      },
      { threshold: 0.1 }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => observer.disconnect();
  }, [numericValue, duration, isString, animate, prefersReducedMotion, hasAnimated]);
  
  const displayContent = isString ? value : (hasAnimated ? numericValue : displayValue);
  
  const baseClasses = cn(
    'card',
    animate && !prefersReducedMotion && !isString ? 'card-hover' : '',
    className
  );
  
  return (
    <motion.div
      ref={ref}
      className={baseClasses}
      initial={animate && !prefersReducedMotion ? { opacity: 0, y: 16 } : {}}
      whileInView={animate && !prefersReducedMotion ? { opacity: 1, y: 0 } : {}}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <div className="font-jakarta text-3xl font-bold text-ink">
        {prefix}{displayContent}{suffix}
      </div>
      <div className="mt-1 text-sm text-muted">{label}</div>
    </motion.div>
  );
}