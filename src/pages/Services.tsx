import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Droplets, Layers, ArrowRight, Phone, ChevronDown, CheckCircle, ExternalLink, MapPinned, Home, Camera, Sparkles, FileText, Zap } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { PAGE_SEO } from '../config/seo';

export default function Services() {
  return (
    <main className="bg-[var(--page-bg)]">
      <SeoHead page={PAGE_SEO.services} />
      {/* 1. Opening - Decision Intro */}
      <section className="relative overflow-hidden">
        {/* Warm radial glows, no dot grid */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_70%_35%,rgba(242,101,34,0.07),transparent_68%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_50%_at_10%_80%,rgba(55,65,81,0.025),transparent)]" />
        <div className="absolute top-0 left-0 w-[380px] h-[240px] bg-[radial-gradient(ellipse_55%_50%_at_18%_25%,rgba(242,101,34,0.04),transparent_70%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-14">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/80 border border-brand-orange/12 rounded-full shadow-sm backdrop-blur-sm">
                <span className="w-1.5 h-1.5 bg-brand-orange rounded-full" />
                <span className="text-xs font-semibold text-graphite-600 tracking-wide">Nasze rozwiązania</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-graphite-900 leading-[1.12] tracking-tight">
                Nie wybierasz tylko kominka.
                <br />
                <span className="text-brand-orange">Wybierasz sposób ogrzewania domu.</span>
              </h1>
              <p className="text-base md:text-lg text-graphite-500 leading-[1.7] max-w-lg">
                Robiren pomaga dobrać rozwiązanie do tego, jak chcesz korzystać z kominka – jako źródła klimatu, wsparcia ogrzewania albo dłuższego oddawania ciepła.
              </p>
            </div>

            {/* Right - premium layered selector card */}
            <div className="lg:col-span-5">
              {/* Ghost offset frame */}
              <div className="absolute inset-0 rounded-2xl translate-x-1.5 translate-y-1.5 border border-amber-200/20 pointer-events-none" />
              <div
                className="relative rounded-2xl border border-amber-200/40 p-1.5 space-y-1.5"
                style={{
                  background: 'linear-gradient(160deg, rgba(255,255,255,0.92), rgba(255,252,245,0.88))',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  boxShadow: '0 20px 48px -8px rgba(242,101,34,0.10), 0 6px 18px -4px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)',
                }}
              >
                {/* Top label */}
                <div className="px-4 pt-3 pb-2 flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-graphite-500">Wybierz kierunek</p>
                  <span className="text-[9px] font-medium text-graphite-300 bg-graphite-50 px-2 py-0.5 rounded-full border border-graphite-100">3 rozwiązania</span>
                </div>
                <DirectionMiniCard
                  icon={<Flame className="w-5 h-5" />}
                  label="AIR"
                  description="Ciepło i klimat w pomieszczeniu"
                  accentBg="bg-gradient-to-r from-orange-50/80 to-white"
                  accentBorder="border-brand-orange/15"
                  accentDot="bg-brand-orange"
                />
                <DirectionMiniCard
                  icon={<Droplets className="w-5 h-5" />}
                  label="AQUA"
                  description="Współpraca z instalacją grzewczą"
                  accentBg="bg-gradient-to-r from-sky-50/80 to-white"
                  accentBorder="border-sky-200/50"
                  accentDot="bg-sky-500"
                />
                <DirectionMiniCard
                  icon={<Layers className="w-5 h-5" />}
                  label="APZ"
                  description="Akumulacja i dłuższe oddawanie ciepła"
                  accentBg="bg-gradient-to-r from-amber-50/80 to-white"
                  accentBorder="border-amber-200/50"
                  accentDot="bg-amber-600"
                />
                {/* Bottom trust note */}
                <div className="px-4 pb-3 pt-1">
                  <p className="text-[10px] text-graphite-300 text-center">Dobór zależy od domu i oczekiwań</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AIR */}
      <section id="air" className="relative py-8 md:py-12 overflow-hidden scroll-mt-20">
        {/* Warm orange section surface */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50/30 via-amber-50/10 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse_55%_55%_at_15%_30%,rgba(242,101,34,0.06),transparent_65%)] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-200/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-orange-aa bg-brand-orange/8 px-3 py-1.5 rounded-lg mb-5 border border-brand-orange/10">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                Najpopularniejszy wybór
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-graphite-900 leading-tight">
                AIR – <span className="text-brand-orange">klasyczne ciepło kominka</span>
              </h2>
              <p className="mt-4 text-[15px] text-graphite-500 leading-[1.7]">
                Wkłady powietrzne ogrzewają pomieszczenia i tworzą klimat domowego ogniska. To najprostszy i najczęściej wybierany kierunek dla osób, które chcą kominek do salonu.
              </p>
              <ul className="mt-6 space-y-3">
                <FeatureBullet text="Do salonu i strefy dziennej" />
                <FeatureBullet text="Prosty kierunek wyboru" />
                <FeatureBullet text="Mocny efekt wizualny ognia" />
              </ul>
              <a
                href="https://robiren.eu/12-air"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-7 text-sm font-semibold text-brand-orange hover:text-brand-orange-dark transition-all duration-200 group"
              >
                <span className="border-b border-brand-orange/30 group-hover:border-brand-orange pb-0.5">Zobacz produkty</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            <ServiceImageCard
              src="/aie.webp"
              alt="Kominek narożny AIR z szybą boczną – realizacja Robiren"
              tint="orange"
            />
          </div>
        </div>
      </section>

      {/* AQUA */}
      <section id="aqua" className="relative py-8 md:py-12 overflow-hidden scroll-mt-20">
        {/* Cool blue tint surface */}
        <div className="absolute inset-0 bg-gradient-to-bl from-sky-50/20 via-blue-50/10 to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse_55%_55%_at_85%_30%,rgba(56,189,248,0.06),transparent_65%)] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-200/40 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Image first on desktop */}
            <div className="lg:order-1 order-2">
              <ServiceImageCard
                src="/aqnew.webp"
                alt="Kominek AQUA z modułem technicznym – realizacja Robiren"
                tint="blue"
              />
            </div>

            <div className="lg:order-2 order-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 border border-sky-100 px-3 py-1.5 rounded-lg mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                Ciepło dla całego domu
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-graphite-900 leading-tight">
                AQUA – <span className="text-brand-orange">kominek współpracujący z ogrzewaniem</span>
              </h2>
              <p className="mt-4 text-[15px] text-graphite-500 leading-[1.7]">
                Rozwiązania z płaszczem wodnym mogą współpracować z instalacją grzewczą budynku, dlatego sprawdzają się tam, gdzie kominek ma pełnić bardziej użytkową funkcję.
              </p>
              <ul className="mt-6 space-y-3">
                <FeatureBullet text="Wsparcie ogrzewania domu" accent="blue" />
                <FeatureBullet text="Dla bardziej użytkowego zastosowania" accent="blue" />
                <FeatureBullet text="Dobór zależny od instalacji" accent="blue" />
              </ul>
              <a
                href="https://robiren.eu/14-aqua"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-7 text-sm font-semibold text-brand-orange hover:text-brand-orange-dark transition-all duration-200 group"
              >
                <span className="border-b border-brand-orange/30 group-hover:border-brand-orange pb-0.5">Zobacz produkty</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* APZ */}
      <section id="apz" className="relative py-8 md:py-12 overflow-hidden scroll-mt-20">
        {/* Beige / sand tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-50/20 via-[#FAF6ED]/30 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-200/40 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-100 px-3 py-1.5 rounded-lg mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
              Akumulacja ciepła
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-graphite-900 leading-tight">
              APZ – <span className="text-brand-orange">akumulacyjne paleniska zduńskie</span>
            </h2>
            <p className="mt-4 text-[15px] text-graphite-500 leading-[1.7]">
              APZ to rozwiązania tworzone z myślą o magazynowaniu i stopniowym oddawaniu ciepła. Dobre dla osób, które chcą stabilniejszego komfortu cieplnego.
            </p>
          </div>

          {/* APZ features rail */}
          <div className="relative max-w-4xl mx-auto mb-8">
            <div
              className="relative rounded-2xl border border-amber-100/80 overflow-hidden"
              style={{
                background: 'linear-gradient(160deg, rgba(255,255,255,0.95), rgba(255,252,240,0.90))',
                boxShadow: '0 4px 16px rgba(180,120,30,0.07), 0 1px 4px rgba(0,0,0,0.04)',
              }}
            >
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-400/25 to-transparent" />
              <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-amber-100/60">
                <ApzFeature icon={<Layers className="w-5 h-5" />} title="Dłuższe oddawanie ciepła" />
                <ApzFeature icon={<Flame className="w-5 h-5" />} title="Zduński charakter rozwiązania" />
                <ApzFeature icon={<CheckCircle className="w-5 h-5" />} title="Komfort i stabilność" />
              </div>
            </div>
          </div>

          {/* APZ image – full width on section, premium card */}
          <div className="max-w-2xl mx-auto">
            <ServiceImageCard
              src="/apnew.webp"
              alt="Kominek APZ z wysoką zabudową – akumulacyjne palenisko zduńskie Robiren"
              tint="amber"
              aspect="aspect-[4/3]"
            />
          </div>

          <div className="mt-8 text-center">
            <a
              href="https://robiren.eu/26-apz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-orange hover:text-brand-orange-dark transition-all duration-200 group"
            >
              <span className="border-b border-brand-orange/30 group-hover:border-brand-orange pb-0.5">Zobacz produkty</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. Porównanie */}
      <section className="relative py-6 md:py-10">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-graphite-200/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8 md:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-[2.25rem] font-bold text-graphite-900 leading-tight">
              AIR, AQUA czy APZ –
              <span className="text-brand-orange"> szybkie porównanie</span>
            </h2>
          </div>

          {/* Desktop table */}
          <div className="hidden md:block relative overflow-hidden rounded-2xl border border-graphite-100/80 shadow-sm"
               style={{ background: 'linear-gradient(160deg, rgba(255,255,255,1), rgba(255,253,248,0.98))' }}>
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: 'linear-gradient(to right, rgba(250,248,244,0.9), rgba(250,248,244,0.7), rgba(250,248,244,0.9))' }}>
                  <th className="text-left px-6 py-5 font-semibold text-graphite-400 w-[28%] text-xs uppercase tracking-wider"></th>
                  <th className="text-left px-6 py-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-brand-orange/8 rounded-lg flex items-center justify-center border border-brand-orange/10">
                        <Flame className="w-3.5 h-3.5 text-brand-orange" />
                      </div>
                      <span className="font-bold text-graphite-900">AIR</span>
                    </div>
                  </th>
                  <th className="text-left px-6 py-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-sky-50 rounded-lg flex items-center justify-center border border-sky-100">
                        <Droplets className="w-3.5 h-3.5 text-sky-600" />
                      </div>
                      <span className="font-bold text-graphite-900">AQUA</span>
                    </div>
                  </th>
                  <th className="text-left px-6 py-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-amber-50 rounded-lg flex items-center justify-center border border-amber-100">
                        <Layers className="w-3.5 h-3.5 text-amber-700" />
                      </div>
                      <span className="font-bold text-graphite-900">APZ</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-graphite-100/60">
                <ComparisonRow
                  label="Najlepsze, gdy chcesz..."
                  air="Ciepła i klimatu w pomieszczeniu"
                  aqua="Wsparcia ogrzewania domu"
                  apz="Dłuższego oddawania ciepła"
                  isHighlight
                />
                <ComparisonRow
                  label="Główna funkcja"
                  air="Ogrzewanie powietrzne"
                  aqua="Płaszcz wodny"
                  apz="Akumulacja ciepła"
                />
                <ComparisonRow
                  label="Poziom złożoności"
                  air="Prostszy kierunek"
                  aqua="Bardziej złożony kierunek"
                  apz="Indywidualny dobór"
                />
                <ComparisonRow
                  label="Typowy kierunek"
                  air="Salon / strefa dzienna"
                  aqua="Dom z instalacją grzewczą"
                  apz="Komfort cieplny"
                />
                <ComparisonRow
                  label="Wymaga omówienia instalacji?"
                  air="Zwykle mniej niż AQUA"
                  aqua="Tak"
                  apz="Zależy od projektu"
                />
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            <MobileComparisonCard
              icon={<Flame className="w-5 h-5" />}
              title="AIR"
              rows={[
                ['Najlepsze, gdy chcesz...', 'Ciepła i klimatu w pomieszczeniu'],
                ['Główna funkcja', 'Ogrzewanie powietrzne'],
                ['Poziom złożoności', 'Prostszy kierunek'],
                ['Typowy kierunek', 'Salon / strefa dzienna'],
                ['Wymaga omówienia instalacji?', 'Zwykle mniej niż AQUA'],
              ]}
              accentBorder="border-t-brand-orange"
              accentBg="bg-orange-50/30"
            />
            <MobileComparisonCard
              icon={<Droplets className="w-5 h-5" />}
              title="AQUA"
              rows={[
                ['Najlepsze, gdy chcesz...', 'Wsparcia ogrzewania domu'],
                ['Główna funkcja', 'Płaszcz wodny'],
                ['Poziom złożoności', 'Bardziej złożony kierunek'],
                ['Typowy kierunek', 'Dom z instalacją grzewczą'],
                ['Wymaga omówienia instalacji?', 'Tak'],
              ]}
              accentBorder="border-t-sky-400"
              accentBg="bg-sky-50/30"
            />
            <MobileComparisonCard
              icon={<Layers className="w-5 h-5" />}
              title="APZ"
              rows={[
                ['Najlepsze, gdy chcesz...', 'Dłuższego oddawania ciepła'],
                ['Główna funkcja', 'Akumulacja ciepła'],
                ['Poziom złożoności', 'Indywidualny dobór'],
                ['Typowy kierunek', 'Komfort cieplny'],
                ['Wymaga omówienia instalacji?', 'Zależy od projektu'],
              ]}
              accentBorder="border-t-amber-500"
              accentBg="bg-amber-50/30"
            />
          </div>
        </div>
      </section>

      {/* 5. Jak Robiren pomaga wybrać */}
      <section className="relative py-6 md:py-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-50/6 to-transparent pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[radial-gradient(ellipse,rgba(242,101,34,0.03),transparent_70%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8 md:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-[2.25rem] font-bold text-graphite-900 leading-tight">
              Nie musisz wybierać
              <span className="text-brand-orange"> samodzielnie</span>
            </h2>
            <p className="mt-3 text-[15px] text-graphite-500 leading-[1.7]">
              Dobór kominka zależy od domu, instalacji, oczekiwań i sposobu użytkowania. Dlatego zamiast zgadywać, przechodzimy przez kilka prostych kroków.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Timeline */}
            <div className="lg:col-span-2">
              <div className="relative pl-10 space-y-7">
                <div className="absolute left-[14px] top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-brand-orange/40 via-brand-orange/20 to-brand-orange/5" />
                <TimelineStep number={1} title="Opisujesz dom i oczekiwania" description="Krótko opowiadasz, jakiego kominka szukasz i jak wygląda miejsce montażu." />
                <TimelineStep number={2} title="Określamy możliwe kierunki" description="Na podstawie informacji pomagamy zawęzić wybór do jednego lub dwóch typów rozwiązań." />
                <TimelineStep number={3} title="Dobieramy typ rozwiązania" description="Wspólnie wybieramy konkretny kierunek – AIR, AQUA, APZ lub inny." />
                <TimelineStep number={4} title="Przechodzimy do wyceny i realizacji" description="Przygotowujemy informacje potrzebne do dalszej decyzji i kolejnych kroków." />
              </div>
            </div>

            {/* Side panel */}
            <div
              className="relative rounded-2xl p-6 h-fit overflow-hidden border border-amber-100/60"
              style={{
                background: 'linear-gradient(160deg, rgba(255,255,255,0.97), rgba(255,252,244,0.94))',
                boxShadow: '0 4px 16px rgba(180,120,30,0.07), 0 1px 4px rgba(0,0,0,0.04)',
              }}
            >
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/15 to-transparent" />
              <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-brand-orange/10 rounded-tr-lg" />

              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-graphite-500 mb-5">Co warto przygotować?</p>
              <div className="space-y-3.5">
                <PrepItem icon={<MapPinned className="w-4 h-4" />} text="Kod pocztowy" />
                <PrepItem icon={<Home className="w-4 h-4" />} text="Typ budynku" />
                <PrepItem icon={<Camera className="w-4 h-4" />} text="Zdjęcie miejsca montażu" optional />
                <PrepItem icon={<Sparkles className="w-4 h-4" />} text="Inspiracja wyglądu" optional />
                <PrepItem icon={<FileText className="w-4 h-4" />} text="Opis oczekiwań" />
              </div>
              <p className="mt-5 text-xs text-graphite-500 leading-relaxed border-t border-amber-100/60 pt-4">
                Zdjęcia są pomocne, ale nie są wymagane na start.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="relative py-6 md:py-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-[radial-gradient(ellipse,rgba(242,101,34,0.05),transparent_60%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative rounded-2xl overflow-hidden px-6 sm:px-10 md:px-14 py-8 md:py-10 border border-amber-100/50"
            style={{
              background: 'linear-gradient(160deg, #FFFFFF 0%, #FFFCF5 60%, #FFF8EC 100%)',
              boxShadow: '0 8px 32px rgba(242,101,34,0.07), 0 2px 8px rgba(0,0,0,0.05)',
            }}
          >
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-graphite-200/30 to-transparent" />
            <div className="absolute top-0 left-0 w-14 h-14 border-t-2 border-l-2 border-brand-orange/10 rounded-tl-2xl" />
            <div className="absolute bottom-0 right-0 w-14 h-14 border-b-2 border-r-2 border-brand-orange/10 rounded-br-2xl" />

            <div className="relative max-w-2xl mx-auto text-center">
              <h2 className="text-2xl sm:text-3xl md:text-[2.25rem] font-bold text-graphite-900 leading-tight">
                Nadal nie wiesz,
                <span className="text-brand-orange"> co wybrać?</span>
              </h2>
              <p className="mt-4 text-[15px] text-graphite-500 leading-[1.7] max-w-lg mx-auto">
                Opisz swój dom i oczekiwania – pomożemy dobrać kierunek bez technicznego chaosu.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/darmowa-wycena"
                  className="relative inline-flex items-center gap-2 px-8 py-4 bg-brand-orange text-white font-semibold rounded-xl hover:bg-brand-orange-dark transition-all duration-300 shadow-orange-glow hover:shadow-orange-glow-lg hover:-translate-y-0.5 group"
                >
                  <span className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                  <span className="relative">Darmowa wycena</span>
                  <ArrowRight className="relative w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

              <a
                href="tel:577677177"
                className="mt-6 inline-flex items-center gap-2 text-sm text-graphite-500 hover:text-brand-orange transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-orange" />
                Zadzwoń: <span className="font-semibold text-graphite-700">577 677 177</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* --- Components --- */

type ServiceImageTint = 'orange' | 'blue' | 'amber';

const serviceImageTints: Record<ServiceImageTint, { glow: string; border: string; overlay: string; cornerTl: string; cornerBr: string }> = {
  orange: {
    glow: 'radial-gradient(ellipse 80% 65% at 55% 50%, rgba(242,101,34,0.09), transparent 68%)',
    border: 'rgba(220,160,80,0.35)',
    overlay: 'linear-gradient(165deg, rgba(255,240,210,0.10) 0%, transparent 40%, rgba(110,55,10,0.08) 100%)',
    cornerTl: 'rgba(255,235,180,0.16)',
    cornerBr: 'rgba(242,101,34,0.09)',
  },
  blue: {
    glow: 'radial-gradient(ellipse 80% 65% at 55% 50%, rgba(56,189,248,0.08), transparent 68%)',
    border: 'rgba(147,197,253,0.40)',
    overlay: 'linear-gradient(165deg, rgba(219,234,254,0.10) 0%, transparent 40%, rgba(30,64,175,0.06) 100%)',
    cornerTl: 'rgba(186,230,253,0.18)',
    cornerBr: 'rgba(56,189,248,0.08)',
  },
  amber: {
    glow: 'radial-gradient(ellipse 80% 65% at 55% 50%, rgba(217,119,6,0.08), transparent 68%)',
    border: 'rgba(196,160,90,0.35)',
    overlay: 'linear-gradient(165deg, rgba(255,248,220,0.10) 0%, transparent 40%, rgba(120,80,10,0.08) 100%)',
    cornerTl: 'rgba(255,248,180,0.16)',
    cornerBr: 'rgba(217,119,6,0.09)',
  },
};

function ServiceImageCard({ src, alt, tint, aspect = 'aspect-[4/3]' }: { src: string; alt: string; tint: ServiceImageTint; aspect?: string }) {
  const t = serviceImageTints[tint];
  return (
    <div className="relative">
      {/* Ambient glow */}
      <div className="absolute -inset-5 rounded-3xl pointer-events-none" style={{ background: t.glow }} />
      {/* Ghost offset frame */}
      <div className="absolute inset-0 rounded-2xl translate-x-1.5 translate-y-1.5 border pointer-events-none" style={{ borderColor: t.border.replace('0.35', '0.20') }} />

      <div
        className={`relative rounded-2xl overflow-hidden ${aspect}`}
        style={{
          border: `1px solid ${t.border}`,
          boxShadow: '0 16px 48px -8px rgba(0,0,0,0.12), 0 4px 16px -4px rgba(0,0,0,0.08)',
        }}
      >
        <img
          src={src}
          alt={alt}
          width={600}
          height={450}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
          style={{ objectPosition: '50% 40%' }}
        />
        {/* Warm tint overlay */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: t.overlay }} />
        {/* Corner highlights */}
        <div className="absolute top-0 left-0 w-24 h-24 pointer-events-none" style={{ background: `radial-gradient(circle at 0% 0%, ${t.cornerTl}, transparent 70%)` }} />
        <div className="absolute bottom-0 right-0 w-24 h-24 pointer-events-none" style={{ background: `radial-gradient(circle at 100% 100%, ${t.cornerBr}, transparent 70%)` }} />
        {/* Inset highlight */}
        <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18), inset 0 0 32px rgba(0,0,0,0.07)' }} />
      </div>
    </div>
  );
}

function DirectionMiniCard({ icon, label, description, accentBg, accentBorder, accentDot }: { icon: React.ReactNode; label: string; description: string; accentBg: string; accentBorder: string; accentDot: string }) {
  return (
    <a
      href={`#${label.toLowerCase()}`}
      className={`flex items-center gap-4 ${accentBg} border ${accentBorder} rounded-xl px-5 py-4 hover:shadow-md hover:scale-[1.01] transition-all duration-200 cursor-pointer group`}
    >
      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm border border-graphite-100/50 group-hover:shadow-md transition-shadow">
        <span className="text-brand-orange">{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-bold text-graphite-900">{label}</p>
          <span className={`w-1.5 h-1.5 rounded-full ${accentDot} opacity-60`} />
        </div>
        <p className="text-xs text-graphite-500 mt-0.5">{description}</p>
      </div>
      <ArrowRight className="w-3.5 h-3.5 text-graphite-300 group-hover:text-brand-orange group-hover:translate-x-0.5 transition-all shrink-0" />
    </a>
  );
}

function FeatureBullet({ text, accent = 'orange' }: { text: string; accent?: 'orange' | 'blue' }) {
  const isBlue = accent === 'blue';
  return (
    <li className="flex items-center gap-3 list-none">
      <div
        className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
        style={{
          background: isBlue ? 'rgba(56,189,248,0.08)' : 'rgba(242,101,34,0.08)',
          border: `1px solid ${isBlue ? 'rgba(56,189,248,0.18)' : 'rgba(242,101,34,0.15)'}`,
        }}
      >
        <CheckCircle className={`w-3.5 h-3.5 ${isBlue ? 'text-sky-500' : 'text-brand-orange'}`} />
      </div>
      <span className="text-sm text-graphite-600">{text}</span>
    </li>
  );
}

function ApzFeature({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3 px-5 py-5 group hover:bg-amber-50/30 transition-colors">
      <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center shrink-0 border border-amber-100/60 group-hover:scale-105 transition-transform">
        <span className="text-amber-700">{icon}</span>
      </div>
      <p className="text-sm font-semibold text-graphite-800">{title}</p>
    </div>
  );
}

function ComparisonRow({ label, air, aqua, apz, isHighlight = false }: { label: string; air: string; aqua: string; apz: string; isHighlight?: boolean }) {
  return (
    <tr className={`hover:bg-amber-50/20 transition-colors ${isHighlight ? 'bg-brand-orange/[0.02]' : ''}`}>
      <td className={`px-6 py-4 font-semibold text-xs uppercase tracking-wide ${isHighlight ? 'text-graphite-700' : 'text-graphite-500'}`}>{label}</td>
      <td className="px-6 py-4 text-[13px] text-graphite-600">{air}</td>
      <td className="px-6 py-4 text-[13px] text-graphite-600">{aqua}</td>
      <td className="px-6 py-4 text-[13px] text-graphite-600">{apz}</td>
    </tr>
  );
}

function MobileComparisonCard({ icon, title, rows, accentBorder, accentBg }: { icon: React.ReactNode; title: string; rows: [string, string][]; accentBorder: string; accentBg: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`border border-graphite-100 border-t-[3px] ${accentBorder} rounded-2xl overflow-hidden shadow-sm`}
      style={{ background: 'linear-gradient(160deg, #FFFFFF, #FDFAF6)' }}
    >
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between px-5 py-4 ${open ? accentBg : ''} transition-colors`}
      >
        <div className="flex items-center gap-3">
          <span className="text-brand-orange">{icon}</span>
          <span className="font-bold text-graphite-900">{title}</span>
        </div>
        <ChevronDown className={`w-4 h-4 text-graphite-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-5 pb-4 space-y-3">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3 text-sm py-1 border-b border-graphite-50 last:border-0">
              <span className="text-graphite-500">{label}</span>
              <span className="text-graphite-800 font-medium text-right">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TimelineStep({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="relative">
      <div className="absolute -left-10 top-0 w-7 h-7 bg-gradient-to-br from-brand-orange to-brand-orange-dark text-white text-[11px] font-bold rounded-lg flex items-center justify-center shadow-md shadow-brand-orange/20 border-2 border-white">
        {number}
      </div>
      <h3 className="text-[15px] font-bold text-graphite-800">{title}</h3>
      <p className="mt-1 text-sm text-graphite-500 leading-relaxed">{description}</p>
    </div>
  );
}

function PrepItem({ icon, text, optional }: { icon: React.ReactNode; text: string; optional?: boolean }) {
  return (
    <div className="flex items-center gap-3 group">
      <div className="w-7 h-7 bg-brand-orange/6 rounded-lg flex items-center justify-center shrink-0 border border-brand-orange/8 group-hover:bg-brand-orange/10 transition-colors">
        <span className="text-brand-orange">{icon}</span>
      </div>
      <span className="text-sm text-graphite-600 font-medium">{text}</span>
      {optional && <span className="text-[9px] text-graphite-300 bg-graphite-50 px-1.5 py-0.5 rounded border border-graphite-100 font-medium">opcjonalne</span>}
    </div>
  );
}

function ShopLink({ label }: { label: string }) {
  return (
    <a
      href="https://robiren.eu"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white border border-graphite-200/80 rounded-xl text-sm font-medium text-graphite-700 hover:border-brand-orange/30 hover:text-brand-orange hover:shadow-sm transition-all duration-200 group"
    >
      {label}
      <ExternalLink className="w-3 h-3 text-graphite-300 group-hover:text-brand-orange transition-colors" />
    </a>
  );
}
