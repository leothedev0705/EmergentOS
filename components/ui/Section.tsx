"use client";

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

type SectionProps = {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  contentClassName?: string;
  as?: React.ElementType;
  animate?: boolean;
  id?: string;
};

export function Section({
  children,
  title,
  subtitle,
  className,
  titleClassName,
  subtitleClassName,
  contentClassName,
  as: Component = 'section',
  animate = true,
  id,
}: SectionProps) {
  const prefersReducedMotion = useReducedMotion();
  
  const headerContent = (title || subtitle) && (
    <div className="mb-10 text-center md:mb-14">
      {title && (
        <h2 className={cn("text-balance", titleClassName)}>
          {title}
        </h2>
      )}
      {subtitle && (
        <p className={cn("mx-auto mt-3 max-w-2xl text-balance text-muted", subtitleClassName)}>
          {subtitle}
        </p>
      )}
    </div>
  );
  
  // If reduced motion or animation disabled, render without motion
  if (prefersReducedMotion || !animate) {
    return (
      <Component className={cn("section-py", className)} id={id}>
        <div className="container">
          {headerContent}
          <div className={contentClassName}>{children}</div>
        </div>
      </Component>
    );
  }
  
  return (
    <Component className={cn("section-py", className)} id={id}>
      <div className="container">
        {headerContent}
        <motion.div
          className={contentClassName}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </Component>
  );
}