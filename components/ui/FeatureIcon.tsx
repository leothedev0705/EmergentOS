"use client";

import { 
  BarChart4,
  Calendar,
  Clock,
  CreditCard,
  FileText,
  Gift,
  Globe,
  Heart,
  LifeBuoy,
  LucideIcon,
  MessageCircle,
  PieChart,
  ShieldCheck,
  Sparkles,
  UserRound,
  Wallet,
  AlertCircle,
  Bell,
  Briefcase,
  ClipboardCheck,
  LineChart,
  Settings,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/cn';

// Map feature IDs to Lucide icons
const iconMap: Record<string, LucideIcon> = {
  // Client relations
  'client-360': UserRound,
  'client-management': Users,
  'client-timeline': Clock,
  
  // Automations
  'automations': Sparkles,
  'reminders': Bell,
  'greetings': Gift,
  'premium-payments': Calendar,
  
  // Insights
  'insights': LineChart,
  'missing-premiums': AlertCircle,
  'surplus-income': BarChart4,
  'investment-opportunities': PieChart,
  
  // Compliance
  'compliance': ShieldCheck,
  'audit': ClipboardCheck,
  'security': LifeBuoy,
  
  // General
  'onboarding': Briefcase,
  'advisor-crm': MessageCircle,
  'files': FileText,
  'settings': Settings,
  'wallet': Wallet,
  'payment': CreditCard,
  'global': Globe,
};

type FeatureIconProps = {
  id: string;
  className?: string;
  iconClassName?: string;
  ringClassName?: string;
  showRing?: boolean;
  size?: number;
};

export function FeatureIcon({
  id,
  className,
  iconClassName,
  ringClassName,
  showRing = true,
  size = 24,
}: FeatureIconProps) {
  // Get icon from map or use default
  const Icon = iconMap[id] || Sparkles;
  
  if (!showRing) {
    return (
      <Icon 
        size={size} 
        className={cn("text-primary", iconClassName)} 
        aria-hidden="true" 
      />
    );
  }
  
  return (
    <div className={cn("relative inline-flex", className)}>
      <div className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full bg-primary/10",
        ringClassName
      )}>
        <Icon 
          size={size} 
          className={cn("text-primary", iconClassName)} 
          aria-hidden="true" 
        />
      </div>
    </div>
  );
}