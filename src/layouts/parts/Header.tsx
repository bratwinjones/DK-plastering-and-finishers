import { Link, useLocation } from 'react-router';
import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              src="/assets/uploads/dk-plastering-logo.png"
              alt="DK Plastering and Finishers"
              className="block h-auto max-h-10 md:max-h-12 w-auto max-w-[200px] object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={[
                  'text-sm font-medium tracking-wide transition-colors duration-200',
                  location.pathname === item.href
                    ? 'text-primary border-b-2 border-accent pb-0.5'
                    : 'text-foreground hover:text-accent',
                ].join(' ')}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+27000000000"
              className="hidden lg:flex items-center gap-1.5 text-sm font-medium text-primary hover:text-accent transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>Call Us</span>
            </a>
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center px-4 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded hover:bg-accent transition-colors duration-200"
            >
              Get a Quote
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-foreground hover:text-accent transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-border">
          <nav aria-label="Mobile navigation" className="flex flex-col px-4 py-4 gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={[
                  'px-3 py-2.5 text-sm font-medium rounded transition-colors',
                  location.pathname === item.href
                    ? 'bg-muted text-primary'
                    : 'text-foreground hover:bg-muted hover:text-primary',
                ].join(' ')}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-3 px-4 py-2.5 bg-primary text-primary-foreground text-sm font-semibold rounded text-center hover:bg-accent transition-colors"
            >
              Get a Free Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
