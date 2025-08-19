import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-ink pt-16 text-white">
      <div className="container">
        <div className="grid grid-cols-2 gap-8 pb-12 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4">
          {/* Product column */}
          <div>
            <h3 className="mb-4 text-base font-semibold text-white">Product</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/products" className="text-sm text-white/70 transition hover:text-white">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm text-white/70 transition hover:text-white">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="text-sm text-white/70 transition hover:text-white">
                  Case Studies
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Company column */}
          <div>
            <h3 className="mb-4 text-base font-semibold text-white">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-sm text-white/70 transition hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-white/70 transition hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/70 transition hover:text-white">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Resources column */}
          <div>
            <h3 className="mb-4 text-base font-semibold text-white">Resources</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/resources" className="text-sm text-white/70 transition hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/70 transition hover:text-white">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/compliance" className="text-sm text-white/70 transition hover:text-white">
                  Compliance
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Legal column */}
          <div>
            <h3 className="mb-4 text-base font-semibold text-white">Legal</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm text-white/70 transition hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/70 transition hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <p className="text-xs text-white/50">
                  Investment involves risk. Past performance does not guarantee future results.
                </p>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
          © {currentYear} EmergentOS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}