import pricing from '@/data/pricing.json';
import faqs from '@/data/faqs.json';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { LottiePlayer } from '@/components/ui/LottiePlayer';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Finance from '@animations/Finance.json';
import type { FAQ as FAQType } from '@/types';

export default function PricingPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-brand py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1>Simple plans for serious advisors</h1>
            <p className="mt-4 text-lg text-muted">
              Transparent pricing. Annual plans save ~20%. GST extra.
            </p>
            <div className="mt-8 flex justify-center">
              <LottiePlayer 
                json={Finance as unknown as object} 
                className="h-24 w-24 opacity-70" 
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Pricing Table */}
      <Section>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {pricing.map((plan: any, idx: number) => {
            const isPopular = plan.popular;
            
            return (
              <div
                key={plan.tier}
                className={`relative rounded-2xl border ${
                  isPopular ? 'border-primary shadow-soft-xl' : 'border-border shadow-soft-lg'
                } bg-white p-6 transition hover:shadow-soft-xl`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-white">
                    Most popular
                  </div>
                )}
                
                {/* Plan name and price */}
                <div className="mb-5 space-y-2">
                  <h3 className="text-xl font-bold">{plan.tier}</h3>
                  <div className="flex items-baseline">
                    {typeof plan.priceMonthlyINR === 'number' ? (
                      <>
                        <span className="text-3xl font-bold text-ink">₹{plan.priceMonthlyINR}</span>
                        <span className="text-sm text-muted">/mo per seat</span>
                      </>
                    ) : (
                      <span className="text-2xl font-bold text-ink">Custom pricing</span>
                    )}
                  </div>
                  
                  {/* Seats */}
                  <div className="text-sm text-muted">
                    {typeof plan.seats === 'number' ? `${plan.seats} seats included` : 'Unlimited seats'}
                  </div>
                  
                  {/* Annual savings */}
                  {plan.savings && (
                    <div className="inline-block rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                      {plan.savings}
                    </div>
                  )}
                </div>
                
                {/* Features */}
                <ul className="mb-8 space-y-3 text-sm">
                  {plan.features.map((feature: string) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                {/* CTA */}
                <Button
                  href="/contact"
                  variant={isPopular ? 'primary' : 'outline'}
                  className="w-full justify-center"
                >
                  {plan.cta}
                </Button>
              </div>
            );
          })}
        </div>
        
        {/* GST Note */}
        <p className="mt-6 text-center text-sm text-muted">
          All prices are exclusive of applicable GST.
        </p>
      </Section>
      
      {/* FAQ Section */}
      <Section 
        title="FAQs" 
        className="bg-bgsoft"
      >
        <div className="mx-auto max-w-3xl divide-y rounded-2xl border bg-white">
          {(faqs as unknown as FAQType[]).filter((faq) => 
            faq.q.toLowerCase().includes('billing') || 
            faq.q.toLowerCase().includes('trial') || 
            faq.q.toLowerCase().includes('export')
          ).map((faq, idx) => (
            <details key={idx} className="group p-6">
              <summary className="flex cursor-pointer items-center justify-between text-lg font-medium text-ink">
                {faq.q}
                <span className="ml-6 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/10 bg-white text-primary">
                  <svg
                    className="h-3.5 w-3.5 transition-transform group-open:-rotate-180"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </Section>
      
      {/* Compliance Note */}
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm text-muted">
            Investments are subject to market risks. Past performance does not guarantee future results.
          </p>
        </div>
      </Section>
      
      {/* CTA Section */}
      <Section>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-accent p-8 text-center text-white shadow-soft-xl md:p-12">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-80" />
          <div className="relative">
            <h2 className="text-white">Start your 14-day trial—no credit card required.</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/80">
              Get up and running in minutes. See how EmergentOS can transform your advisory practice.
            </p>
            <div className="mt-8 flex justify-center">
              <Button 
                href="/contact" 
                variant="outline" 
                className="border-white/20 bg-white/10 text-white hover:bg-white/20"
                icon={<ArrowRight className="h-4 w-4" />}
                iconPosition="right"
              >
                Start free trial
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}