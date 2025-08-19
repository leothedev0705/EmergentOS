import cases from '@/data/case-studies.json';
import { notFound } from 'next/navigation';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { LottiePlayer } from '@/components/ui/LottiePlayer';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import Finance from '@animations/Finance.json';

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return (cases as any[]).map((c) => ({ slug: c.slug }));
}

export default function CaseStudyDetailPage({ params }: Params) {
  const caseStudy = (cases as any[]).find((c) => c.slug === params.slug);
  
  if (!caseStudy) {
    return notFound();
  }
  
  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-brand py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Case Study
            </div>
            <h1>{caseStudy.title}</h1>
          </div>
        </div>
      </div>
      
      {/* Case Study Content */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 flex justify-center">
            <LottiePlayer 
              json={Finance as unknown as object} 
              className="h-48 w-48" 
            />
          </div>
          
          <div className="space-y-8">
            <div>
              <h2>The Challenge</h2>
              <p className="mt-4 text-muted">{caseStudy.problem}</p>
            </div>
            
            <div>
              <h2>The Solution</h2>
              <p className="mt-4 text-muted">{caseStudy.solution}</p>
            </div>
            
            <div>
              <h2>The Results</h2>
              <p className="mt-4 text-muted">{caseStudy.result}</p>
            </div>
          </div>
          
          <div className="mt-12">
            <Button 
              href="/case-studies" 
              variant="outline"
              icon={<ArrowLeft className="h-4 w-4" />}
              iconPosition="left"
            >
              Back to case studies
            </Button>
          </div>
        </div>
      </Section>
      
      {/* CTA Section */}
      <Section className="bg-bgsoft">
        <div className="mx-auto max-w-3xl text-center">
          <h2>Ready to achieve similar results?</h2>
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