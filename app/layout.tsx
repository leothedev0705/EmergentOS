import type { Metadata } from 'next';
import './globals.css';
import { Analytics } from '@/components/Analytics';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'EmergentOS — Faster Onboarding, Smarter Automations',
  description:
    'Onboard clients in hours, automate touchpoints, and get insights that grow wallet share.',
  metadataBase: new URL('https://www.example.com'),
  openGraph: {
    title: 'EmergentOS — Faster Onboarding, Smarter Automations',
    description:
      'Onboard clients in hours, automate touchpoints, and get insights that grow wallet share.',
    url: 'https://www.example.com',
    siteName: 'EmergentOS',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EmergentOS — Faster Onboarding, Smarter Automations',
    description:
      'Onboard clients in hours, automate touchpoints, and get insights that grow wallet share.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-dvh bg-bg font-inter text-ink antialiased">
        <Analytics />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}