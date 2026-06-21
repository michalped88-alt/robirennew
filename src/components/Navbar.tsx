import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Strona główna' },
  { to: '/o-nas', label: 'O nas' },
  { to: '/uslugi', label: 'Usługi' },
  { to: '/realizacje', label: 'Realizacje' },
];

const shopLinks = [
  { href: 'https://robiren.eu/12-air', label: 'AIR' },
  { href: 'https://robiren.eu/14-aqua', label: 'AQUA' },
  { href: 'https://robiren.eu/26-apz', label: 'APZ' },
];

const FacebookIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-graphite-100/70 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="shrink-0">
            <img
              src="/robi-Photoroom.webp"
              alt="Robiren"
              width={120}
              height={40}
              decoding="async"
              className="h-10 md:h-12 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'text-brand-orange bg-brand-orange/5'
                    : 'text-graphite-700 hover:text-graphite-900 hover:bg-graphite-50'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {shopLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-lg text-sm font-medium text-graphite-700 hover:text-graphite-900 hover:bg-graphite-50 transition-colors"
              >
                {link.label}
              </a>
            ))}

            <Link
              to="/kontakt"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/kontakt')
                  ? 'text-brand-orange bg-brand-orange/5'
                  : 'text-graphite-700 hover:text-graphite-900 hover:bg-graphite-50'
              }`}
            >
              Kontakt
            </Link>
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="https://www.facebook.com/superkominki/?locale=pl_PL"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Robiren"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-[#1877F2] bg-[#1877F2]/7 hover:bg-[#1877F2]/12 border border-[#1877F2]/15 hover:border-[#1877F2]/25 transition-all duration-200"
            >
              <FacebookIcon />
              <span className="hidden md:inline">Facebook</span>
            </a>
            <Link
              to="/darmowa-wycena"
              className="hidden sm:inline-flex items-center px-5 py-2.5 bg-brand-orange text-white text-sm font-semibold rounded-lg hover:bg-brand-orange-dark transition-all duration-200 shadow-orange-glow hover:shadow-orange-glow-lg hover:-translate-y-0.5"
            >
              Darmowa wycena
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-graphite-700 hover:bg-graphite-50 transition-colors"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-graphite-100 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive(link.to)
                    ? 'text-brand-orange bg-brand-orange/5'
                    : 'text-graphite-700 hover:bg-graphite-50'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {shopLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-3 rounded-lg text-base font-medium text-graphite-700 hover:bg-graphite-50 transition-colors"
              >
                {link.label}
              </a>
            ))}

            <Link
              to="/kontakt"
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                isActive('/kontakt')
                  ? 'text-brand-orange bg-brand-orange/5'
                  : 'text-graphite-700 hover:bg-graphite-50'
              }`}
            >
              Kontakt
            </Link>

            <div className="pt-3 px-4 space-y-2">
              <a
                href="https://www.facebook.com/superkominki/?locale=pl_PL"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-lg text-sm font-semibold text-[#1877F2] bg-[#1877F2]/7 border border-[#1877F2]/15 hover:bg-[#1877F2]/12 transition-colors"
              >
                <FacebookIcon />
                Facebook
              </a>
              <Link
                to="/darmowa-wycena"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-5 py-3 bg-brand-orange text-white font-semibold rounded-lg hover:bg-brand-orange-dark transition-colors"
              >
                Darmowa wycena
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
