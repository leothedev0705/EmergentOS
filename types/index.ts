export type KPISet = {
    aumHandled: string;
    avgOnboardingTimeHours: number;
    advisorsServed: number;
    automationHoursSavedMonthly: number;
  };
  
  export type Feature = {
    id: string;
    title: string;
    description: string;
    icon?: string;
  };
  
  export type PricingTier = {
    tier: "Starter" | "Growth" | "Enterprise";
    priceMonthlyINR: number | null;
    seats: number | "Unlimited";
    features: string[];
    cta: string;
  };
  
  export type FAQ = { q: string; a: string };
  
  export type Testimonial = {
    author: string;
    role: string;
    text: string;
  };
  
  export type CaseStudy = {
    slug: string;
    title: string;
    problem: string;
    solution: string;
    result: string;
  };

  export type Product = {
    id: string;
    title: string;
    description: string;
  };

  export type ValueProp = {
    title: string;
    subtitle: string;
    icon: string;
  };
  