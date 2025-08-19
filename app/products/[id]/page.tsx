import features from '@/data/features.json';
import { notFound } from 'next/navigation';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { LottiePlayer } from '@/components/ui/LottiePlayer';
import { ArrowLeft, CheckCircle } from 'lucide-react';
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

type Params = { params: { id: string } };

export function generateStaticParams() {
  return (features as any[]).map((feature) => ({ id: feature.id }));
}

export default function ProductDetailPage({ params }: Params) {
  const feature = (features as Feature[]).find((f) => f.id === params.id);
  
  if (!feature) {
    return notFound();
  }
  
  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-brand py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              EmergentOS Product
            </div>
            <h1>{feature.title}</h1>
            <p className="mt-4 mx-auto max-w-2xl text-lg text-muted">
              {feature.description}
            </p>
          </div>
        </div>
      </div>
      
      {/* Product Content */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 flex justify-center">
            <LottiePlayer 
              json={featureAnimations[feature.id] || AssistantBot as unknown as object} 
              className="h-64 w-64" 
            />
          </div>
          
          <div className="space-y-8">
            <div>
              <h2>Overview</h2>
              <p className="mt-4 text-muted">
                {feature.description} This powerful feature of EmergentOS helps financial advisors streamline their workflows and provide better service to their clients.
              </p>
            </div>
            
            <div>
              <h2>Key Benefits</h2>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-1 h-5 w-5 text-accent" />
                  <span>Save time with automated workflows and intelligent suggestions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-1 h-5 w-5 text-accent" />
                  <span>Enhance client relationships with personalized interactions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-1 h-5 w-5 text-accent" />
                  <span>Ensure compliance with regulatory requirements</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-1 h-5 w-5 text-accent" />
                  <span>Gain insights to grow your business and better serve your clients</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h2>How It Works</h2>
              <p className="mt-4 text-muted">
                EmergentOS {feature.title} integrates seamlessly with your existing workflows, providing a powerful yet intuitive interface for managing your financial advisory practice. Our cloud-based solution ensures you have access to your data anytime, anywhere, while maintaining the highest levels of security and compliance.
              </p>
            </div>
          </div>
          
          <div className="mt-12">
            <Button 
              href="/products" 
              variant="outline"
              icon={<ArrowLeft className="h-4 w-4" />}
              iconPosition="left"
            >
              Back to products
            </Button>
          </div>
        </div>
      </Section>
      
      {/* CTA Section */}
      <Section className="bg-bgsoft">
        <div className="mx-auto max-w-3xl text-center">
          <h2>Ready to get started?</h2>
          <p className="mt-4 text-muted">
            Join hundreds of advisors who are using EmergentOS to transform their practices.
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