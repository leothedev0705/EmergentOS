import features from '@/data/features.json';
import { Section } from '@/components/ui/Section';
import { FeatureIcon } from '@/components/ui/FeatureIcon';
import { LottiePlayer } from '@/components/ui/LottiePlayer';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import AssistantBot from '@animations/Assistant-Bot.json';
import CRM from '@animations/CRM.json';
import Finance from '@animations/Finance.json';
import type { Feature } from '@/types';

// Map feature IDs to Lottie animations
const featureAnimations: Record<string, any> = {
  'advisor-crm': CRM,
  'client-relations': AssistantBot,
  'missing-premiums': Finance,
  'surplus-income': Finance,
  'client-timeline': CRM,
  'files': AssistantBot,
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-brand py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1>Our Products</h1>
            <p className="mt-4 text-lg text-muted">
              A comprehensive suite of tools designed specifically for financial advisors to streamline operations and enhance client relationships.
            </p>
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <Section>
        <div className="grid grid-cols-1 gap-8 md:gap-12">
          {(features as unknown as Feature[]).map((feature, idx) => (
            <div 
              key={feature.id} 
              className={`grid items-center gap-6 rounded-2xl border bg-white p-6 shadow-soft-lg transition hover:shadow-soft-xl md:grid-cols-2 ${idx % 2 === 1 ? 'md:grid-flow-dense' : ''}`}
            >
              <div className={idx % 2 === 1 ? 'md:col-start-2' : ''}>
                <div className="mb-4 flex items-center gap-2 text-sm text-muted">
                  <FeatureIcon id={feature.id} showRing={false} />
                  <span>Feature</span>
                </div>
                <h2 className="text-2xl font-bold">{feature.title}</h2>
                <p className="mt-3 text-muted">{feature.description}</p>
                <div className="mt-6">
                  <Button 
                    href={`/products/${feature.id}`}
                    variant="outline"
                  >
                    Learn more
                  </Button>
                </div>
              </div>
              
              <div className={`flex justify-center ${idx % 2 === 1 ? 'md:col-start-1' : ''}`}>
                <LottiePlayer 
                  json={featureAnimations[feature.id] || AssistantBot as unknown as object} 
                  className="h-64 w-64" 
                />
              </div>
            </div>
          ))}
        </div>
      </Section>
      
      {/* CTA Section */}
      <Section className="bg-bgsoft">
        <div className="mx-auto max-w-3xl text-center">
          <h2>Ready to transform your advisory practice?</h2>
          <p className="mt-4 text-muted">
            Join hundreds of advisors who are saving time, reducing errors, and growing their business with EmergentOS.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button href="/contact">Book a demo</Button>
            <Button href="/pricing" variant="outline">View pricing</Button>
          </div>
        </div>
      </Section>
    </>
  );
}