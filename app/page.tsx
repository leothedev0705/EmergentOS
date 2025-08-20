import kpis from '@/data/kpis.json';
import features from '@/data/features.json';
import testimonials from '@/data/testimonials.json';
import faqs from '@/data/faqs.json';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { KPI } from '@/components/ui/KPI';
import { FeatureIcon } from '@/components/ui/FeatureIcon';
import { GlassCard } from '@/components/ui/GlassCard';
import { LottiePlayer } from '@/components/ui/LottiePlayer';
import { ArrowRight, CheckCircle, Lock, Shield } from 'lucide-react';
import AssistantBot from '@animations/Assistant-Bot.json';
import CRM from '@animations/CRM.json';
import Finance from '@animations/Finance.json';
import type { Feature, Testimonial as TestimonialType, FAQ as FAQType } from '@/types';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-hero-dark py-24 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary opacity-20 blur-3xl" />
        </div>
        <div className="container relative">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="text-center lg:text-left">
              <h1 className="text-balance text-white">
                All your advisory ops in one fast, compliant workspace
              </h1>
              <p className="mt-4 text-balance text-lg text-white/80">
                Onboard clients in hours, automate touchpoints, and get insights that grow wallet share.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                <Button href="/contact" variant="primary">
                  Book a demo
                </Button>
                <Button href="/pricing" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Explore pricing
                </Button>
              </div>
              
              {/* Trust badges */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-white/70 lg:justify-start">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span>99.95% Uptime</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-accent" />
                  <span>Encryption at rest & transit</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-accent" />
                  <span>Role-based access</span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center lg:block">
              <LottiePlayer 
                json={AssistantBot as unknown as object} 
                className="h-64 w-64 sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-full"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* KPI Stats Section */}
      <Section className="bg-white py-12 md:py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
          <KPI 
            value={kpis.aumHandled as unknown as string} 
            label="AUM handled" 
          />
          <KPI 
            value={kpis.avgOnboardingTimeHours} 
            label="Avg. onboarding time" 
            suffix=" hrs" 
          />
          <KPI 
            value={kpis.advisorsServed} 
            label="Advisors served" 
          />
          <KPI 
            value={kpis.automationHoursSavedMonthly} 
            label="Hours saved monthly" 
          />
        </div>
      </Section>
      
      {/* Features Section */}
      <Section 
        title="Do more with less" 
        subtitle="Automations and insights built for advisory ops."
        className="bg-bgsoft"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(features as unknown as Feature[]).map((feature) => (
            <div key={feature.id} className="card card-hover">
              <div className="mb-4">
                <FeatureIcon id={feature.id} />
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-2 text-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </Section>
      
      {/* Principles Section */}
      <Section 
        title="Principles" 
        subtitle="Simplicity meets innovation—minimalist execution with modern capabilities."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <GlassCard light className="p-6">
            <h3 className="text-lg font-semibold">Blazing fast</h3>
            <p className="mt-2 text-sm text-muted">Under 200ms TTFB, optimized bundles for snappy performance even on mobile networks.</p>
          </GlassCard>
          
          <GlassCard light className="p-6">
            <h3 className="text-lg font-semibold">Bank-grade trust</h3>
            <p className="mt-2 text-sm text-muted">Encryption, audit trails, and access controls that meet financial industry standards.</p>
          </GlassCard>
          
          <GlassCard light className="p-6">
            <h3 className="text-lg font-semibold">Automate toil</h3>
            <p className="mt-2 text-sm text-muted">Workflows that save hours weekly by handling repetitive tasks without manual effort.</p>
          </GlassCard>
        </div>
      </Section>
      
      {/* Why Us Section */}
      <Section className="bg-bgsoft">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2>Why us</h2>
            <p className="mt-4">
              Move beyond spreadsheets and stitched tools—reduce ops toil and compliance risk.
            </p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-1 h-5 w-5 text-accent" />
                <span>All client data in one secure, compliant workspace</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-1 h-5 w-5 text-accent" />
                <span>Automations that work while you sleep</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-1 h-5 w-5 text-accent" />
                <span>Insights that grow wallet share and reduce churn</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-1 h-5 w-5 text-accent" />
                <span>Compliance-ready exports and audit trails</span>
              </li>
            </ul>
          </div>
          
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-30 blur-xl" />
            <LottiePlayer 
              json={CRM as unknown as object} 
              className="relative h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64"
            />
          </div>
        </div>
      </Section>
      
      {/* Testimonials Section */}
      <Section 
        title="What advisors say" 
        className="bg-white"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(testimonials as unknown as TestimonialType[]).slice(0, 3).map((testimonial, idx) => (
            <div key={idx} className="card card-hover">
              <div className="absolute right-6 top-6 text-4xl text-primary/10">&ldquo;</div>
              <p className="relative text-muted">&ldquo;{testimonial.text}&rdquo;</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10" />
                <div>
                  <div className="font-medium text-ink">{testimonial.author}</div>
                  <div className="text-xs text-muted">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
      
      {/* FAQ Section */}
      <Section 
        title="FAQs" 
        className="bg-bgsoft"
      >
        <div className="mx-auto max-w-3xl divide-y rounded-2xl border bg-white">
          {(faqs as unknown as FAQType[]).slice(0, 3).map((faq, idx) => (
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
            <div className="mt-4 flex justify-center">
              <LottiePlayer 
                json={Finance as unknown as object} 
                className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 opacity-70"
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}