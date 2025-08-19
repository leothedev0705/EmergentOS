import { Section } from '@/components/ui/Section';
import { Shield, Lock, FileCheck } from 'lucide-react';

export default function CompliancePage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-brand py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1>Compliance & Security</h1>
            <p className="mt-4 text-lg text-muted">
              Our commitment to protecting your data and maintaining regulatory compliance with EmergentOS.
            </p>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <Section>
        <div className="mx-auto max-w-3xl space-y-12">
          {/* Risk Disclosure */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Shield className="h-6 w-6 text-primary" />
              <h2>Risk Disclosure</h2>
            </div>
            <div className="rounded-2xl border bg-white p-6 shadow-soft-lg">
              <p className="text-muted">
                Investment involves risk. Past performance does not guarantee future results. The value of investments and the income from them can go down as well as up and investors may not get back the amounts originally invested.
              </p>
              <p className="mt-4 text-muted">
                The information provided through our platform is for informational purposes only and should not be considered as financial advice. Always consult with a qualified financial advisor before making investment decisions.
              </p>
            </div>
          </div>
          
          {/* Regulatory Information */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <FileCheck className="h-6 w-6 text-primary" />
              <h2>Regulatory Information</h2>
            </div>
            <div className="rounded-2xl border bg-white p-6 shadow-soft-lg">
              <p className="text-muted">
                <strong>Placeholder: Regulator/distributor disclosures (to be replaced by legal).</strong>
              </p>
              <p className="mt-4 text-muted">
                EmergentOS is designed to help financial advisors maintain compliance with applicable regulations. However, it is the responsibility of each user to ensure that their use of the platform complies with all relevant laws and regulations in their jurisdiction.
              </p>
            </div>
          </div>
          
          {/* Privacy & Data Processing */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Lock className="h-6 w-6 text-primary" />
              <h2>Privacy & Data Processing</h2>
            </div>
            <div className="rounded-2xl border bg-white p-6 shadow-soft-lg">
              <p className="text-muted">
                We take data privacy seriously. All user data is encrypted both in transit and at rest. We implement strict access controls and maintain detailed audit logs of all system activities.
              </p>
              <p className="mt-4 text-muted">
                For detailed information about how we collect, use, and protect your data, please see our <a href="#" className="text-primary">Privacy Policy</a> and <a href="#" className="text-primary">Data Processing Agreement</a>.
              </p>
            </div>
          </div>
          
          {/* Security Measures */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Shield className="h-6 w-6 text-primary" />
              <h2>Security Measures</h2>
            </div>
            <div className="rounded-2xl border bg-white p-6 shadow-soft-lg">
              <p className="text-muted">
                EmergentOS employs industry-standard security measures, including:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
                <li>End-to-end encryption for all data in transit and at rest</li>
                <li>Multi-factor authentication</li>
                <li>Role-based access controls</li>
                <li>Regular security audits and penetration testing</li>
                <li>Compliance with SOC 2 and ISO 27001 standards</li>
              </ul>
            </div>
          </div>
          
          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Shield className="h-8 w-8" />
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Lock className="h-8 w-8" />
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <FileCheck className="h-8 w-8" />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}