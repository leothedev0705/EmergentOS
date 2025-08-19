import { Section } from '@/components/ui/Section';
import { LottiePlayer } from '@/components/ui/LottiePlayer';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { CheckCircle } from 'lucide-react';
import AssistantBot from '@animations/Assistant-Bot.json';

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-brand py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1>About Us</h1>
            <p className="mt-4 text-lg text-muted">
              We are dedicated to simplifying the work of financial brokers and making personal finance more organized, efficient, and accessible for everyone.
            </p>
          </div>
        </div>
      </div>
      
      {/* Company Overview */}
      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2>Company Overview</h2>
            <p className="mt-4 text-muted">
              We are a company dedicated to simplifying the work of financial brokers and making personal finance more organized, efficient, and accessible for everyone.
            </p>
            <p className="mt-4 text-muted">
              Our platform combines cutting-edge technology with deep industry expertise to create solutions that save time, reduce errors, and enhance client relationships.
            </p>
            <div className="mt-8">
              <Button href="/contact">Get in touch</Button>
            </div>
          </div>
          
          <div className="flex justify-center">
            <LottiePlayer 
              json={AssistantBot as unknown as object} 
              className="h-64 w-64" 
            />
          </div>
        </div>
      </Section>
      
      {/* Our App Features */}
      <Section 
        title="Our First App for Financial Brokers" 
        subtitle="A comprehensive solution designed specifically for the needs of financial advisors."
        className="bg-bgsoft"
      >
        <div className="space-y-8">
          <div className="rounded-2xl border bg-white p-6 shadow-soft-lg">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">1</div>
              <h3 className="text-xl font-semibold">Industry-leading CRM designed specifically for financial brokers</h3>
            </div>
            <p className="text-muted">
              Purpose-built for the unique needs of financial advisors, with features that streamline client management, document storage, and compliance tracking.
            </p>
          </div>
          
          <div className="rounded-2xl border bg-white p-6 shadow-soft-lg">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">2</div>
              <h3 className="text-xl font-semibold">Adds a personalized touch to client relations</h3>
            </div>
            <ul className="ml-10 space-y-2 text-muted">
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-accent" />
                <span>Greetings on special occasions (birthdays, anniversaries, etc.)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-accent" />
                <span>Premium payment reminders</span>
              </li>
            </ul>
          </div>
          
          <div className="rounded-2xl border bg-white p-6 shadow-soft-lg">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">3</div>
              <h3 className="text-xl font-semibold">Provides critical business insights</h3>
            </div>
            <ul className="ml-10 space-y-2 text-muted">
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-accent" />
                <span>Tracks missing premiums</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-accent" />
                <span>Identifies clients with surplus income who are not investing enough</span>
              </li>
            </ul>
          </div>
          
          <div className="rounded-2xl border bg-white p-6 shadow-soft-lg">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">4</div>
              <h3 className="text-xl font-semibold">Client timeline management</h3>
            </div>
            <ul className="ml-10 space-y-2 text-muted">
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-accent" />
                <span>Records significant life events</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-accent" />
                <span>Highlights new opportunities for investments and benefits</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>
      
      {/* Founders */}
      <Section 
        title="Our Founders" 
        subtitle="The company is founded by three passionate individuals with a vision to revolutionize the financial services industry."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <GlassCard light className="p-6 text-center">
            <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-primary/10"></div>
            <h3 className="text-xl font-semibold">Ishant Yadav</h3>
            <p className="text-sm text-muted">16 years old, pursuing Commerce</p>
          </GlassCard>
          
          <GlassCard light className="p-6 text-center">
            <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-primary/10"></div>
            <h3 className="text-xl font-semibold">Leonardo D&apos;Souza</h3>
            <p className="text-sm text-muted">21 years old, Engineer</p>
          </GlassCard>
          
          <GlassCard light className="p-6 text-center">
            <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-primary/10"></div>
            <h3 className="text-xl font-semibold">Shardul Bhande</h3>
            <p className="text-sm text-muted">19 years old, pursuing B.Com</p>
          </GlassCard>
        </div>
      </Section>
      
      {/* CTA Section */}
      <Section className="bg-bgsoft">
        <div className="mx-auto max-w-3xl text-center">
          <h2>Join us on our mission</h2>
          <p className="mt-4 text-muted">
            We&apos;re building the future of financial advisory technology with EmergentOS. Get in touch to learn more about our platform or career opportunities.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button href="/contact">Contact us</Button>
            <Button href="/products" variant="outline">Explore products</Button>
          </div>
        </div>
      </Section>
    </>
  );
}