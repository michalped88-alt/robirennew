import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Wrench, ArrowRight, ExternalLink, FileText, ChevronDown, Clock, Building2 } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { PAGE_SEO } from '../config/seo';

export default function Contact() {
  return (
    <main className="bg-[var(--page-bg)]">
      <SeoHead page={PAGE_SEO.contact} />

      {/* 1. Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_70%_35%,rgba(242,101,34,0.07),transparent_68%)]" />
        <div className="absolute top-0 left-0 w-[380px] h-[260px] bg-[radial-gradient(ellipse_55%_50%_at_15%_28%,rgba(242,101,34,0.035),transparent_70%)] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">

            {/* Left */}
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/80 border border-brand-orange/12 rounded-full shadow-sm backdrop-blur-sm">
                <span className="w-1.5 h-1.5 bg-brand-orange rounded-full" />
                <span className="text-xs font-semibold text-graphite-600 tracking-wide">Kontakt</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-graphite-900 leading-[1.1] tracking-tight">
                Skontaktuj się
                <span className="text-brand-orange"> z Robiren</span>
              </h1>
              <p className="text-[15px] text-graphite-500 leading-[1.7] max-w-sm">
                Masz pytanie o kominek, montaż, serwis albo darmową wycenę? Wybierz najwygodniejszą formę kontaktu.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <TrustChip icon={<MapPin className="w-3.5 h-3.5" />} text="Salon w Lublinie" tint="warm" />
                <TrustChip icon={<FileText className="w-3.5 h-3.5" />} text="Darmowa wycena" tint="orange" />
                <TrustChip icon={<Wrench className="w-3.5 h-3.5" />} text="Serwis" tint="amber" />
              </div>
            </div>

            {/* Right – premium layered selector card */}
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl translate-x-1.5 translate-y-1.5 border border-amber-200/20 pointer-events-none" />
              <div
                className="relative rounded-2xl border border-amber-200/35 overflow-hidden"
                style={{
                  background: 'linear-gradient(160deg, rgba(255,255,255,0.96), rgba(255,252,245,0.92))',
                  boxShadow: '0 16px 48px -8px rgba(242,101,34,0.09), 0 4px 16px -4px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.9)',
                }}
              >
                <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-amber-100/40">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-graphite-500">Wybierz formę kontaktu</p>
                  <span className="text-[9px] font-medium text-graphite-300 bg-graphite-50 px-2 py-0.5 rounded-full border border-graphite-100">3 opcje</span>
                </div>

                <div className="p-2 space-y-1.5">
                  {/* Primary – wycena */}
                  <Link
                    to="/darmowa-wycena"
                    className="group flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 transition-all duration-200 hover:shadow-sm hover:-translate-y-px"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,244,232,0.90), rgba(255,250,244,0.85))',
                      border: '1px solid rgba(242,101,34,0.16)',
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center border border-brand-orange/15 shadow-sm">
                        <FileText className="w-4 h-4 text-brand-orange" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-graphite-900">Darmowa wycena</p>
                        <p className="text-[11px] text-graphite-500 mt-0.5">Nowe projekty kominkowe</p>
                      </div>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-orange text-white text-xs font-semibold rounded-lg shadow-sm group-hover:bg-brand-orange-dark transition-colors">
                      Przejdź <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </Link>

                  {/* Secondary – telefon */}
                  <a
                    href="tel:577677177"
                    className="group flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 transition-all duration-200 hover:shadow-sm hover:-translate-y-px"
                    style={{
                      background: 'linear-gradient(135deg, rgba(239,246,255,0.70), rgba(248,252,255,0.60))',
                      border: '1px solid rgba(147,197,253,0.30)',
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center border border-sky-100 shadow-sm">
                        <Phone className="w-4 h-4 text-sky-500" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-graphite-900">Telefon</p>
                        <p className="text-[11px] text-graphite-500 mt-0.5">Szybkie pytania i ustalenia</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-sm font-bold text-graphite-800 group-hover:text-sky-600 transition-colors">577 677 177</span>
                  </a>

                  {/* Tertiary – serwis */}
                  <a
                    href="tel:515155255"
                    className="group flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 transition-all duration-200 hover:shadow-sm hover:-translate-y-px"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,251,235,0.70), rgba(255,254,245,0.60))',
                      border: '1px solid rgba(196,160,80,0.22)',
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center border border-amber-100 shadow-sm">
                        <Wrench className="w-4 h-4 text-amber-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-graphite-900">Serwis</p>
                        <p className="text-[11px] text-graphite-500 mt-0.5">Istniejące kominki</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-sm font-bold text-graphite-800 group-hover:text-amber-700 transition-colors">515 155 255</span>
                  </a>
                </div>

                <div className="px-5 py-3 border-t border-amber-100/40">
                  <p className="text-[10px] text-graphite-500 text-center">Salon czynny – zadzwoń, aby potwierdzić dostępność</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Dane kontaktowe */}
      <section className="py-5 md:py-7">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-4">

            {/* Dane firmy – neutral warm */}
            <div
              className="rounded-2xl p-5 md:p-6 border"
              style={{
                background: 'linear-gradient(160deg, #FFFFFF, #FFFDF8)',
                borderColor: 'rgba(210,185,140,0.28)',
                boxShadow: '0 2px 12px rgba(180,140,60,0.06), 0 1px 3px rgba(0,0,0,0.04)',
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'rgba(242,101,34,0.08)', border: '1px solid rgba(242,101,34,0.14)' }}>
                  <Building2 className="w-3.5 h-3.5 text-brand-orange" />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-graphite-500">Dane firmy</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-brand-orange/60 shrink-0 mt-0.5" />
                  <div className="text-sm text-graphite-700">
                    <p className="font-semibold leading-snug">P.P.H.U. ROBI-REN Robert Pulik</p>
                    <p className="text-graphite-500 mt-0.5 text-xs">NIP: 7122373421</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-brand-orange/60 shrink-0" />
                  <span className="text-sm text-graphite-700">Piękna 4, 20-423 Lublin</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-brand-orange/60 shrink-0" />
                  <a href="mailto:biuro@robiren.pl" className="text-sm text-graphite-700 hover:text-brand-orange transition-colors">biuro@robiren.pl</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-brand-orange/60 shrink-0" />
                  <span className="text-sm text-graphite-700">Pon–Pt, 8:00–16:00</span>
                </div>
              </div>
            </div>

            {/* Telefony – blue trust */}
            <div
              className="rounded-2xl p-5 md:p-6 border"
              style={{
                background: 'linear-gradient(160deg, rgba(239,246,255,0.60), rgba(248,252,255,0.50), #FFFFFF)',
                borderColor: 'rgba(147,197,253,0.30)',
                boxShadow: '0 2px 12px rgba(56,130,246,0.05), 0 1px 3px rgba(0,0,0,0.04)',
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.18)' }}>
                  <Phone className="w-3.5 h-3.5 text-sky-500" />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-graphite-500">Telefony</p>
              </div>
              <div className="space-y-0 divide-y divide-sky-100/50">
                <PhoneRow label="Główny" number="577 677 177" href="tel:577677177" />
                <PhoneRow label="Dodatkowy" number="509 795 065" href="tel:509795065" />
                <PhoneRow label="Serwis" number="515 155 255" href="tel:515155255" />
              </div>
            </div>

            {/* Szybkie akcje – orange accent */}
            <div
              className="rounded-2xl p-5 md:p-6 border"
              style={{
                background: 'linear-gradient(160deg, rgba(255,247,237,0.65), rgba(255,252,245,0.55), #FFFFFF)',
                borderColor: 'rgba(242,101,34,0.18)',
                boxShadow: '0 2px 12px rgba(242,101,34,0.06), 0 1px 3px rgba(0,0,0,0.04)',
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'rgba(242,101,34,0.09)', border: '1px solid rgba(242,101,34,0.16)' }}>
                  <ArrowRight className="w-3.5 h-3.5 text-brand-orange" />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-graphite-500">Szybkie akcje</p>
              </div>
              <div className="space-y-2">
                <ActionButton href="tel:577677177" icon={<Phone className="w-4 h-4" />} label="Zadzwoń" variant="orange" />
                <ActionButton href="mailto:biuro@robiren.pl" icon={<Mail className="w-4 h-4" />} label="Napisz email" variant="neutral" />
                <ActionButton href="tel:515155255" icon={<Wrench className="w-4 h-4" />} label="Serwis kominka" variant="amber" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Mapa */}
      <section className="py-5 md:py-7">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">

            {/* Left – address info card */}
            <div
              className="rounded-2xl p-6 border h-full"
              style={{
                background: 'linear-gradient(160deg, #FFFFFF, #FFFDF9)',
                borderColor: 'rgba(210,185,140,0.28)',
                boxShadow: '0 2px 12px rgba(180,140,60,0.06), 0 1px 3px rgba(0,0,0,0.04)',
              }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg mb-4 text-[10px] font-semibold text-brand-orange"
                   style={{ background: 'rgba(242,101,34,0.07)', border: '1px solid rgba(242,101,34,0.14)' }}>
                <MapPin className="w-3 h-3" />
                Siedziba i showroom
              </div>

              <h2 className="text-xl font-bold text-graphite-900 leading-tight mb-3">
                Odwiedź nas<span className="text-brand-orange"> w Lublinie</span>
              </h2>
              <p className="text-sm text-graphite-500 leading-[1.7] mb-4">
                Salon i siedziba Robiren znajdują się przy ul. Pięknej 4. Przed wizytą warto umówić się telefonicznie.
              </p>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5 text-sm text-graphite-700">
                  <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                  <span className="font-medium">Piękna 4, 20-423 Lublin</span>
                </div>
                <div className="flex items-center gap-2.5 text-[13px] text-graphite-500">
                  <Clock className="w-3.5 h-3.5 text-graphite-400 shrink-0" />
                  <span>Przed wizytą zadzwoń, aby potwierdzić dostępność</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t" style={{ borderColor: 'rgba(210,185,140,0.20)' }}>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Pi%C4%99kna+4+20-423+Lublin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-orange hover:text-brand-orange-dark transition-colors group"
                >
                  Otwórz w Google Maps
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>

            {/* Right – map */}
            <div
              className="rounded-2xl overflow-hidden border"
              style={{
                borderColor: 'rgba(180,180,160,0.28)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.07), 0 1px 4px rgba(0,0,0,0.04)',
                minHeight: '320px',
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2498.6222906646867!2d22.569862277579713!3d51.22603333121778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4722570800a6d9d3%3A0x971b189aa41f24d7!2sROBIREN!5e0!3m2!1spl!2spl!4v1779709818432!5m2!1spl!2spl"
                className="w-full block"
                style={{ border: 0, height: '100%', minHeight: '320px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa ROBIREN Lublin"
              />
            </div>

          </div>
        </div>
      </section>

      {/* 4. Facebook banner */}
      <section className="py-4 md:py-5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl px-6 py-5 border"
            style={{
              background: 'linear-gradient(135deg, rgba(24,119,242,0.04) 0%, rgba(24,119,242,0.02) 50%, rgba(255,255,255,0.98) 100%)',
              borderColor: 'rgba(24,119,242,0.18)',
              boxShadow: '0 2px 12px rgba(24,119,242,0.06), 0 1px 3px rgba(0,0,0,0.04)',
            }}
          >
            {/* Icon */}
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'rgba(24,119,242,0.10)', border: '1px solid rgba(24,119,242,0.18)' }}
            >
              <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <p className="text-sm font-semibold text-graphite-800">Aktualne realizacje publikujemy na Facebooku</p>
              <p className="text-xs text-graphite-500 mt-0.5">Zdjęcia montaży, aktualności i inspo – śledź na bieżąco</p>
            </div>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 text-white text-xs font-semibold rounded-xl transition-all duration-200 hover:-translate-y-px hover:shadow-md"
              style={{ background: '#1877F2', boxShadow: '0 2px 8px rgba(24,119,242,0.25)' }}
            >
              Obserwuj na Facebooku
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="py-5 md:py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-lg font-bold text-graphite-900 mb-4 text-center">Najczęstsze pytania</h2>
            <div className="space-y-2">
              <FaqItem question="Na jaki email wysłać wiadomość?" answer="Wiadomości można wysyłać na biuro@robiren.pl." />
              <FaqItem question="Gdzie znajduje się Robiren?" answer="Robiren znajduje się przy ul. Pięknej 4, 20-423 Lublin." />
              <FaqItem question="Który numer wybrać w sprawie serwisu?" answer="W sprawach serwisowych najlepiej kontaktować się pod numerem 515 155 255." />
              <FaqItem question="Czy mogę wysłać zapytanie bez zdjęć?" answer="Tak. Zdjęcia, rzuty i inspiracje są opcjonalne. Zapytanie można wysłać również bez załączników." />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="py-5 md:py-9">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative rounded-2xl border overflow-hidden px-6 sm:px-10 py-8 md:py-10 text-center"
            style={{
              background: 'linear-gradient(160deg, #FFFFFF 0%, #FFFCF5 55%, #FFF8EC 100%)',
              borderColor: 'rgba(220,165,70,0.22)',
              boxShadow: '0 8px 32px rgba(242,101,34,0.07), 0 2px 8px rgba(0,0,0,0.05)',
            }}
          >
            {/* Decorative lines */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />
            <div className="absolute top-0 left-0 w-14 h-14 border-t-2 border-l-2 border-brand-orange/10 rounded-tl-2xl" />
            <div className="absolute bottom-0 right-0 w-14 h-14 border-b-2 border-r-2 border-brand-orange/10 rounded-br-2xl" />

            <div className="relative">
              <h2 className="text-xl sm:text-2xl font-bold text-graphite-900 leading-tight">
                Najprościej zacząć od krótkiej
                <span className="text-brand-orange"> rozmowy lub wyceny</span>
              </h2>
              <p className="mt-3 text-sm text-graphite-500 max-w-md mx-auto leading-relaxed">
                Opisz swój pomysł lub pytanie – odpowiemy i pomożemy wybrać kolejny krok.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/darmowa-wycena"
                  className="relative inline-flex items-center gap-2 px-7 py-3.5 bg-brand-orange text-white font-semibold rounded-xl hover:bg-brand-orange-dark transition-all duration-200 shadow-orange-glow hover:shadow-orange-glow-lg hover:-translate-y-0.5 text-sm group"
                >
                  <span className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                  <span className="relative">Darmowa wycena</span>
                  <ArrowRight className="relative w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <a
                  href="tel:577677177"
                  className="inline-flex items-center gap-2 px-5 py-3.5 font-semibold rounded-xl border transition-all duration-200 text-sm hover:-translate-y-0.5"
                  style={{
                    background: 'rgba(255,255,255,0.85)',
                    borderColor: 'rgba(180,140,60,0.25)',
                    color: '#374151',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(242,101,34,0.30)'; (e.currentTarget as HTMLElement).style.color = '#F26522'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(180,140,60,0.25)'; (e.currentTarget as HTMLElement).style.color = '#374151'; }}
                >
                  <Phone className="w-4 h-4 text-brand-orange" />
                  Zadzwoń: 577 677 177
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

/* --- Components --- */

type TrustChipTint = 'warm' | 'orange' | 'amber';
const trustChipStyles: Record<TrustChipTint, { bg: string; border: string; icon: string; text: string }> = {
  warm:   { bg: 'rgba(255,255,255,0.88)',     border: 'rgba(200,180,140,0.30)', icon: 'text-brand-orange', text: 'text-graphite-600' },
  orange: { bg: 'rgba(255,244,232,0.85)',     border: 'rgba(242,101,34,0.20)',  icon: 'text-brand-orange', text: 'text-graphite-700' },
  amber:  { bg: 'rgba(255,251,235,0.85)',     border: 'rgba(196,140,30,0.22)',  icon: 'text-amber-600',    text: 'text-graphite-700' },
};

function TrustChip({ icon, text, tint }: { icon: React.ReactNode; text: string; tint: TrustChipTint }) {
  const s = trustChipStyles[tint];
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold shadow-sm"
      style={{ background: s.bg, border: `1px solid ${s.border}`, backdropFilter: 'blur(8px)' }}
    >
      <span className={`shrink-0 ${s.icon}`}>{icon}</span>
      <span className={s.text}>{text}</span>
    </span>
  );
}

function PhoneRow({ label, number, href }: { label: string; number: string; href: string }) {
  return (
    <div className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
      <span className="text-xs text-graphite-500 font-medium">{label}</span>
      <a href={href} className="text-sm font-semibold text-graphite-800 hover:text-sky-600 transition-colors">
        {number}
      </a>
    </div>
  );
}

type ActionButtonVariant = 'orange' | 'neutral' | 'amber';
const actionButtonStyles: Record<ActionButtonVariant, { bg: string; border: string; iconColor: string; hoverBg: string }> = {
  orange:  { bg: 'rgba(255,244,232,0.70)', border: 'rgba(242,101,34,0.20)',  iconColor: 'text-brand-orange', hoverBg: 'rgba(255,237,215,0.90)' },
  neutral: { bg: 'rgba(248,248,246,0.70)', border: 'rgba(180,180,160,0.25)', iconColor: 'text-graphite-500', hoverBg: 'rgba(242,242,238,0.90)' },
  amber:   { bg: 'rgba(255,251,235,0.70)', border: 'rgba(196,140,30,0.20)',  iconColor: 'text-amber-600',    hoverBg: 'rgba(255,246,215,0.90)' },
};

function ActionButton({ href, icon, label, variant }: { href: string; icon: React.ReactNode; label: string; variant: ActionButtonVariant }) {
  const s = actionButtonStyles[variant];
  return (
    <a
      href={href}
      className="group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 hover:-translate-y-px hover:shadow-sm"
      style={{ background: s.bg, border: `1px solid ${s.border}` }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = s.hoverBg; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = s.bg; }}
    >
      <span className={`shrink-0 ${s.iconColor}`}>{icon}</span>
      <span className="text-sm font-semibold text-graphite-700 group-hover:text-graphite-900 transition-colors flex-1">{label}</span>
      <ArrowRight className="w-3.5 h-3.5 text-graphite-300 group-hover:text-graphite-500 group-hover:translate-x-0.5 transition-all" />
    </a>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`border rounded-xl transition-all duration-200 ${open ? 'bg-white border-brand-orange/15 shadow-sm' : 'bg-white border-graphite-100 hover:border-graphite-200'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 py-3 text-left"
      >
        <span className="text-sm font-medium text-graphite-800">{question}</span>
        <ChevronDown className={`w-4 h-4 text-graphite-400 shrink-0 transition-transform duration-200 ${open ? 'rotate-180 text-brand-orange' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-200 ${open ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="px-5 pb-3 text-sm text-graphite-500 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}
