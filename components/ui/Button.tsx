"use client";

import { forwardRef } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  className?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    children, 
    variant = 'primary', 
    size = 'md', 
    href, 
    className, 
    icon,
    iconPosition = 'left',
    ...props 
  }, ref) => {
    const baseClasses = cn(
      'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50',
      sizeClasses[size],
      {
        'bg-gradient-primary shadow-soft-lg hover:brightness-105': variant === 'primary',
        'bg-white text-primary border border-border hover:bg-tint': variant === 'secondary',
        'bg-transparent border border-border text-ink hover:bg-tint': variant === 'outline',
        'bg-transparent text-primary hover:bg-tint': variant === 'ghost',
        'bg-transparent p-0 text-primary underline underline-offset-4 hover:text-primary/80': variant === 'link',
      },
      className
    );
    
    const content = (
      <>
        {icon && iconPosition === 'left' && icon}
        {children}
        {icon && iconPosition === 'right' && icon}
      </>
    );
    
    if (href) {
      return (
        <Link href={href} className={baseClasses}>
          {content}
        </Link>
      );
    }
    
    return (
      <button ref={ref} className={baseClasses} {...props}>
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };