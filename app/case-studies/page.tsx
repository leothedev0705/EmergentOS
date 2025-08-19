import cases from '@/data/case-studies.json';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { LottiePlayer } from '@/components/ui/LottiePlayer';
import { ArrowRight } from 'lucide-react';
import Finance from '@animations/Finance.json';
import Link from 'next/link';

export default function CaseStudiesPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-brand py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1>Case Studies</h1>
            <p className="mt-4 text-lg text-muted">
              Real-world results from financial advisors using EmergentOS to transform their practices.
            </p>
          </div>
        </div>
      </div>
      
      {/* Case Studies List */}
      <Section>
        <div className="grid grid-cols-1 gap-8 md:gap-12">
          {cases.map((caseStudy: any, idx: number) => (
            <div 
              key={caseStudy.slug} 
              className="grid items-center gap-6 rounded-2xl border bg-white p-6 shadow-soft-lg transition hover:shadow-soft-xl md:grid-cols-2"
            >
              <div>
                <div className="mb-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  Case Study
                </div>
                <h2 className="text-2xl font-bold">{caseStudy.title}</h2>
                <p className="mt-3 text-muted">{caseStudy.problem}</p>
                <div className="mt-6">
                  <Button 
                    href={`/case-studies/${caseStudy.slug}`}
                    variant="outline"
                    icon={<ArrowRight className="h-4 w-4" />}
                    iconPosition="right"
                  >
                    Read case study
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-center">
                <LottiePlayer 
                  json={Finance as unknown as object} 
                  className="h-48 w-48" 
                />
              </div>
            </div>
          ))}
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