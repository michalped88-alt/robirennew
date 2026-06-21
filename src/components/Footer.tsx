import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook } from 'lucide-react';

const pageLinks = [
  { to: '/', label: 'Strona główna' },
  { to: '/o-nas', label: 'O nas' },
  { to: '/uslugi', label: 'Usługi' },
  { to: '/realizacje', label: 'Realizacje' },
  { to: '/kontakt', label: 'Kontakt' },
  { to: '/darmowa-wycena', label: 'Darmowa wycena' },
];

const shopLinks = [
  { href: 'https://robiren.eu', label: 'Wszystkie produkty' },
  { href: 'https://robiren.eu', label: 'Wkłady AIR' },
  { href: 'https://robiren.eu', label: 'Wkłady AQUA' },
  { href: 'https://robiren.eu', label: 'Wkłady APZ' },
  { href: 'https://robiren.eu', label: 'Akcesoria kominkowe' },
];

export default function Footer() {
  return (
    <footer className="relative bg-graphite-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(242,101,34,0.03),transparent)] pointer-events-none" />
      {/* Subtle top gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent" />

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/">
              <img
                src="/robi-Photoroom.webp"
                alt="Robiren"
                width={120}
                height={40}
                loading="lazy"
                decoding="async"
                className="h-10 w-auto brightness-0 invert opacity-90"
              />
            </Link>
            <p className="text-graphite-400 text-sm leading-relaxed">
              Producent kominków i wkładów kominkowych z Lublina. Projektujemy, produkujemy i montujemy kominki najwyższej jakości.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-graphite-500 mb-4">Nawigacja</h3>
            <ul className="space-y-2.5">
              {pageLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-graphite-400 hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-graphite-500 mb-4">Sklep / Katalog</h3>
            <ul className="space-y-2.5">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-graphite-400 hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-graphite-500 mb-4">Kontakt</h3>
            <div className="space-y-3 text-sm text-graphite-400">
              <p className="font-medium text-white/90">P.P.H.U. ROBI-REN Robert Pulik</p>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-orange/70 shrink-0" />
                <span>Piękna 4, 20-423 Lublin</span>
              </div>
              <p className="text-xs text-graphite-500 pl-[26px]">NIP: 7122373421</p>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-orange/70 shrink-0" />
                <a href="mailto:biuro@robiren.pl" className="hover:text-brand-orange transition-colors">
                  biuro@robiren.pl
                </a>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-brand-orange/70 shrink-0" />
                  <a href="tel:577677177" className="hover:text-brand-orange transition-colors">577 677 177</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-brand-orange/70 shrink-0" />
                  <a href="tel:509795065" className="hover:text-brand-orange transition-colors">509 795 065</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-brand-orange/70 shrink-0" />
                  <span>Serwis: <a href="tel:515155255" className="hover:text-brand-orange transition-colors">515 155 255</a></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-graphite-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-graphite-500">
            &copy; {new Date().getFullYear()} Robiren. Wszelkie prawa zastrzeżone.
          </p>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-graphite-500 hover:text-brand-orange transition-colors"
            aria-label="Facebook"
          >
            <Facebook className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
