import { Link } from 'react-router';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            {/* White pill keeps the navy logo readable on the dark footer */}
            <div className="self-start bg-white rounded-lg px-3 py-2 inline-flex">
              <img
                src="/assets/uploads/dk-plastering-logo.png"
                alt="DK Plastering and Finishers"
                className="block h-auto max-h-10 w-auto max-w-[180px] object-contain"
              />
            </div>
            <p className="text-sm text-secondary leading-relaxed max-w-xs">
              Expert plastering and finishing services for Cape Town homeowners. Quality craftsmanship, every time.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-secondary mb-4">Quick Links</h3>
            <nav aria-label="Footer links" className="flex flex-col gap-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/services', label: 'Services' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/about', label: 'About' },
                { href: '/contact', label: 'Contact' },
              ].map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-sm text-secondary hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-secondary mb-4">Contact Us</h3>
            <div className="flex flex-col gap-3">
              <a href="tel:+27000000000" className="flex items-center gap-2 text-sm text-secondary hover:text-accent transition-colors">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+27 (0) 00 000 0000</span>
              </a>
              <a href="mailto:info@dkplasteringandfinishers.co.za" className="flex items-center gap-2 text-sm text-secondary hover:text-accent transition-colors">
                <Mail className="h-4 w-4 shrink-0" />
                <span>info@dkplasteringandfinishers.co.za</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-secondary">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Cape Town, Western Cape</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-secondary">
            &copy; {currentYear} DK Plastering and Finishers. All rights reserved.
          </p>
          <p className="text-xs text-secondary italic">
            Serving Cape Town &amp; surrounds
          </p>
        </div>
      </div>
    </footer>
  );
}
