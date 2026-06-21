import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Award, Flame, Layers, Droplets, ArrowRight, Factory, Users, Lightbulb, Handshake, Leaf, Heart, ShieldCheck, FileText, Zap, Wrench } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { PAGE_SEO } from '../config/seo';

export default function About() {
  return (
    <main className="bg-[var(--page-bg)]">
      <SeoHead page={PAGE_SEO.about} />
      {/* ====== Hero ====== */}
      <section className="relative overflow-hidden">
        {/* Background glows – warm, matching home hero */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_72%_40%,rgba(242,101,34,0.08),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_45%_at_10%_80%,rgba(55,65,81,0.025),transparent)]" />
        <div className="absolute top-0 left-0 w-[420px] h-[280px] bg-[radial-gradient(ellipse_55%_50%_at_18%_28%,rgba(242,101,34,0.035),transparent_70%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 lg:pt-20 pb-10 md:pb-14">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* ── Left column ── */}
            <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/80 border border-brand-orange/12 rounded-full shadow-sm backdrop-blur-sm">
                <span className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-pulse" />
                <span className="text-xs font-semibold text-graphite-600 tracking-wide">O firmie Robiren</span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-graphite-900 leading-[1.1] tracking-tight">
                Polski producent kominków<span className="text-brand-orange"> z Lublina</span>
              </h1>

              <p className="text-sm md:text-[15px] text-graphite-500 leading-[1.7] max-w-md mx-auto lg:mx-0">
                Od ponad 25 lat rozwijamy rozwiązania kominkowe dla domów, łącząc doświadczenie producenta, praktyczne doradztwo i dbałość o jakość wykonania.
              </p>

              {/* Trust cards */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <AboutTrustCard icon={<Factory className="w-3.5 h-3.5" />} label="Produkcja w Lublinie" sub="Lokalna firma i zaplecze" accent="orange" />
                <AboutTrustCard icon={<Clock className="w-3.5 h-3.5" />} label="25+ lat na rynku" sub="Doświadczenie w kominkach" accent="slate" />
                <AboutTrustCard icon={<Lightbulb className="w-3.5 h-3.5" />} label="Doradztwo techniczne" sub="Dobór AIR / AQUA / APZ" accent="green" />
                <AboutTrustCard icon={<Wrench className="w-3.5 h-3.5" />} label="Realizacje i serwis" sub="Wsparcie po montażu" accent="blue" />
              </div>

              {/* Inline stat row */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 pt-1 text-[11px] font-medium text-graphite-500">
                <span className="inline-flex items-center gap-1.5"><Layers className="w-3.5 h-3.5 text-brand-orange" />Własne rozwiązania</span>
                <span className="w-px h-3.5 bg-graphite-200" />
                <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-brand-orange" />Salon przy ul. Pięknej 4</span>
              </div>
            </div>

            {/* ── Right column – premium media card ── */}
            <div className="lg:col-span-7 relative">
              {/* Ambient glow */}
              <div className="absolute -inset-6 rounded-3xl pointer-events-none" style={{ background: 'radial-gradient(ellipse 78% 65% at 55% 50%, rgba(242,101,34,0.09), transparent 68%)' }} />
              {/* Ghost offset frame */}
              <div className="absolute inset-0 rounded-2xl translate-x-2 translate-y-2 border border-amber-200/25 pointer-events-none" />

              <div className="relative rounded-2xl overflow-hidden border border-amber-200/50 ring-1 ring-amber-50/70"
                   style={{ boxShadow: '0 20px 56px -10px rgba(242,101,34,0.14), 0 6px 20px -4px rgba(0,0,0,0.09)' }}>

                <div className="aspect-[3/2] relative overflow-hidden">
                  <img
                    src="/r.webp"
                    alt="Siedziba firmy Robiren – Lublin"
                    width={900}
                    height={600}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: '50% 28%', transform: 'scale(1.04)', transformOrigin: '50% 28%' }}
                  />
                  {/* Warm tint overlay */}
                  <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(165deg, rgba(255,240,210,0.10) 0%, transparent 40%, rgba(110,55,10,0.09) 100%)' }} />
                  {/* Corner highlights */}
                  <div className="absolute top-0 left-0 w-28 h-28 pointer-events-none" style={{ background: 'radial-gradient(circle at 0% 0%, rgba(255,235,180,0.14), transparent 70%)' }} />
                  <div className="absolute bottom-0 right-0 w-28 h-28 pointer-events-none" style={{ background: 'radial-gradient(circle at 100% 100%, rgba(242,101,34,0.09), transparent 70%)' }} />
                  {/* Inset highlight */}
                  <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.20), inset 0 0 36px rgba(0,0,0,0.09)' }} />
                </div>
              </div>

              {/* Badge top-right */}
              <div className="absolute top-4 -right-3 sm:-right-4 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 border border-white/65"
                   style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', boxShadow: '0 8px 24px -4px rgba(0,0,0,0.11), 0 2px 6px -1px rgba(59,130,246,0.10)' }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center border border-blue-100/80" style={{ background: 'rgba(59,130,246,0.08)' }}>
                  <MapPin className="w-3.5 h-3.5 text-blue-500" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-graphite-800">Siedziba Robiren</p>
                  <p className="text-[10px] text-graphite-500">Lublin</p>
                </div>
              </div>

              {/* Badge bottom-left */}
              <div className="absolute -bottom-4 left-4 sm:left-6 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 border border-white/65"
                   style={{ background: 'rgba(255,255,255,0.82)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', boxShadow: '0 8px 24px -4px rgba(0,0,0,0.11), 0 2px 6px -1px rgba(242,101,34,0.09)' }}>
                <div className="w-8 h-8 bg-brand-orange/10 rounded-lg flex items-center justify-center border border-brand-orange/12">
                  <Clock className="w-3.5 h-3.5 text-brand-orange" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-graphite-800">Produkcja i doradztwo</p>
                  <p className="text-[10px] text-graphite-500">25+ lat doświadczenia</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ====== Misja - Editorial + segmented rail ====== */}
      <section className="relative py-10 md:py-14">
        {/* Subtle decorative line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: editorial text */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange-aa mb-4">Nasza misja</p>
              <h2 className="text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-graphite-900 leading-snug mb-5">
                Kominki, które dają więcej niż ciepło
              </h2>
              <div className="space-y-4 text-sm text-graphite-500 leading-[1.8]">
                <p>
                  Tworzymy kominki, które mają dawać nie tylko ciepło, ale też poczucie bezpieczeństwa, trwałości i dobrze zaplanowanej przestrzeni. Każdy projekt traktujemy jako kolejne wyzwanie – od doboru rozwiązania po finalne wykonanie.
                </p>
                <p className="relative pl-4 border-l-2 border-brand-orange/30 text-graphite-700 font-medium italic">
                  Rozwijamy trzy linie produktowe dopasowując je do potrzeb współczesnych domów.
                </p>
                <p>
                  Od ponad 25 lat dostarczamy klientom rozwiązania budujące ciepło domowego ogniska i odpowiadające na zmieniające się potrzeby rynku.
                </p>
              </div>
            </div>

            {/* Right: segmented vertical rail for AIR / AQUA / APZ */}
            <div className="lg:col-span-6">
              <div className="relative bg-white rounded-2xl border border-graphite-100/80 shadow-premium overflow-hidden">
                {/* Top accent line */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-brand-orange/20 via-sky-400/15 to-amber-500/20" />

                <div className="px-5 py-4 border-b border-graphite-100 bg-graphite-50/40 flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-graphite-500">Linie produktowe</p>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-brand-orange/40" />
                    <span className="w-2 h-2 rounded-full bg-sky-400/40" />
                    <span className="w-2 h-2 rounded-full bg-amber-500/40" />
                  </div>
                </div>
                <div className="relative">
                  {/* Vertical connection line – sits behind icons via z-0 */}
                  <div className="absolute left-[29px] top-4 bottom-4 w-px bg-gradient-to-b from-brand-orange/20 via-sky-400/15 to-amber-500/20 z-0" />
                  <div className="divide-y divide-graphite-100/70">
                    <RailSegment icon={<Flame className="w-4 h-4" />} badge="AIR" title="Kominki powietrzne" description="Klasyczne wkłady ogrzewające pomieszczenie ciepłym powietrzem. Najpopularniejszy wybór do salonu." accentColor="text-brand-orange" bgColor="bg-brand-orange/8" borderColor="border-brand-orange/15" solidBg="#FFF3EC" />
                    <RailSegment icon={<Droplets className="w-4 h-4" />} badge="AQUA" title="Kominki z płaszczem wodnym" description="Współpracują z instalacją grzewczą budynku. Dla domów z ogrzewaniem centralnym." accentColor="text-sky-600" bgColor="bg-sky-50" borderColor="border-sky-200/50" solidBg="#EFF6FF" />
                    <RailSegment icon={<Layers className="w-4 h-4" />} badge="APZ" title="Paleniska akumulacyjne" description="Oddają ciepło przez dłuższy czas po wygaśnięciu ognia. Nowoczesne podejście do ogrzewania." accentColor="text-amber-700" bgColor="bg-amber-50" borderColor="border-amber-200/50" solidBg="#FFFBEB" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== Zespół - Horizontal capability timeline ====== */}
      <section className="relative py-10 md:py-14 overflow-hidden">
        {/* Background pattern behind timeline */}
        <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, rgba(55,65,81,1) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-[radial-gradient(ellipse,rgba(242,101,34,0.03),transparent_70%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange-aa mb-2">Zespół i doświadczenie</p>
            <h2 className="text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-graphite-900 leading-tight">Doświadczenie, które pracuje na jakość</h2>
            <p className="mt-3 text-sm text-graphite-500 max-w-lg leading-relaxed">Nad produkcją i rozwojem wkładów czuwa zespół związany z branżą kominkową, technologią i obsługą klienta.</p>
          </div>

          {/* Timeline structure */}
          <div className="relative">
            {/* Connecting line - desktop only */}
            <div className="hidden lg:block absolute top-[32px] left-[calc(12.5%-8px)] right-[calc(12.5%-8px)] h-[3px] rounded-full bg-gradient-to-r from-brand-orange/30 via-brand-orange/15 to-brand-orange/30" />
            <div className="hidden lg:block absolute top-[32px] left-[calc(12.5%-8px)] right-[calc(12.5%-8px)] h-[3px] rounded-full bg-gradient-to-r from-brand-orange/10 via-brand-orange/5 to-brand-orange/10 blur-sm" />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
              <TimelineNode number="01" icon={<Factory className="w-4.5 h-4.5" />} title="Produkcja i technologia" description="Rozwijamy procesy produkcyjne i dbamy o jakość każdego wkładu." />
              <TimelineNode number="02" icon={<Users className="w-4.5 h-4.5" />} title="Doradztwo dla klienta" description="Pomagamy dobrać rozwiązanie i wyjaśniamy różnice między opcjami." />
              <TimelineNode number="03" icon={<Lightbulb className="w-4.5 h-4.5" />} title="Rozwój produktów" description="Pracujemy nad nowymi rozwiązaniami i ulepszamy istniejące linie." />
              <TimelineNode number="04" icon={<Handshake className="w-4.5 h-4.5" />} title="Współpraca z partnerami" description="Budujemy relacje z wykonawcami, zdunami i partnerami handlowymi." />
            </div>
          </div>
        </div>
      </section>

      {/* ====== Co wyróżnia Robiren - Value rows ====== */}
      <section className="relative py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange-aa mb-2">Nasze atuty</p>
            <h2 className="text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-graphite-900 leading-tight">Co wyróżnia Robiren?</h2>
          </div>

          <div className="relative bg-white rounded-2xl border border-graphite-100/80 shadow-premium overflow-hidden">
            {/* Top accent */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/15 to-transparent" />

            <ValueRow icon={<Factory className="w-4.5 h-4.5" />} title="Polski producent" description="Projektujemy i rozwijamy rozwiązania kominkowe dopasowane do potrzeb polskich domów. Cała produkcja odbywa się lokalnie." accent="Lublin" isFirst />
            <ValueRow icon={<Clock className="w-4.5 h-4.5" />} title="Ponad 25 lat doświadczenia" description="Od lat pracujemy nad kominkami powietrznymi, wodnymi i akumulacyjnymi." accent="25+" />
            <ValueRow icon={<Layers className="w-4.5 h-4.5" />} title="Trzy linie rozwiązań" description="Oferujemy wkłady AIR, AQUA i APZ, dzięki czemu łatwiej dobrać rozwiązanie do budynku." accent="AIR / AQUA / APZ" />
            <ValueRow icon={<Leaf className="w-4.5 h-4.5" />} title="Podejście przyjazne środowisku" description="Stawiamy na nowoczesne rozwiązania zgodne z aktualnymi wymaganiami jakości i efektywności." accent="Ekoprojekt" />
            <ValueRow icon={<Heart className="w-4.5 h-4.5" />} title="Indywidualne podejście" description="Pomagamy dopasować kominek do domu, oczekiwań i sposobu użytkowania." accent="Doradztwo" />
            <ValueRow icon={<MapPin className="w-4.5 h-4.5" />} title="Lokalna firma z Lublina" description="Działamy lokalnie, ale tworzymy produkty dla klientów i partnerów z różnych regionów." accent="ul. Piękna 4" />
          </div>
        </div>
      </section>

      {/* ====== Nagrody i certyfikaty ====== */}
      <AwardsSection />

      {/* ====== Stats band ====== */}
      <section className="relative py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-white rounded-2xl border border-graphite-100/80 shadow-premium-lg px-6 md:px-10 py-8 md:py-10 overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(242,101,34,0.03),transparent)] pointer-events-none" />
            {/* Top accent line */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />

            <p className="relative text-[10px] font-bold uppercase tracking-[0.2em] text-graphite-500 text-center mb-7">Robiren w liczbach</p>
            <div className="relative flex flex-col sm:flex-row items-center justify-around gap-8 sm:gap-0">
              <StatItem value="25+" label="lat doświadczenia" icon={<Clock className="w-5 h-5" />} />
              <div className="hidden sm:block w-px h-16 bg-gradient-to-b from-transparent via-graphite-200 to-transparent" />
              <StatItem value="3" label="linie rozwiązań" icon={<Layers className="w-5 h-5" />} />
              <div className="hidden sm:block w-px h-16 bg-gradient-to-b from-transparent via-graphite-200 to-transparent" />
              <StatItem value="Lublin" label="lokalny producent" icon={<MapPin className="w-5 h-5" />} />
              <div className="hidden sm:block w-px h-16 bg-gradient-to-b from-transparent via-graphite-200 to-transparent" />
              <StatItem value="1000+" label="realizacje" icon={<Flame className="w-5 h-5" />} />
            </div>
          </div>
        </div>
      </section>

      {/* ====== CTA - Layered panel ====== */}
      <section className="relative py-10 md:py-14 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse,rgba(242,101,34,0.04),transparent_60%)]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-white rounded-2xl border border-graphite-100/80 shadow-premium-xl overflow-hidden">
            {/* Layered background accents */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/[0.01] via-transparent to-graphite-50/50 pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-graphite-200/50 to-transparent" />

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-brand-orange/10 rounded-tl-2xl" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-brand-orange/10 rounded-br-2xl" />

            <div className="relative grid lg:grid-cols-12 gap-6 p-8 md:p-12 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-orange/5 border border-brand-orange/10 rounded-full mb-4">
                  <Zap className="w-3 h-3 text-brand-orange" />
                  <span className="text-[11px] font-semibold text-graphite-600">Gotowy na pierwszy krok?</span>
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-graphite-900 leading-tight">
                  Chcesz dobrać kominek do swojego domu?
                </h2>
                <p className="mt-3 text-sm text-graphite-500 leading-[1.7] max-w-md">
                  Opisz swoje oczekiwania, a pomożemy wybrać rozwiązanie dopasowane do budynku, stylu życia i sposobu użytkowania.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3">
                <Link to="/darmowa-wycena" className="relative inline-flex items-center gap-2 px-8 py-4 bg-brand-orange text-white font-semibold rounded-xl hover:bg-brand-orange-dark transition-all duration-300 shadow-orange-glow hover:shadow-orange-glow-lg hover:-translate-y-0.5 group">
                  <span className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                  <span className="relative">Darmowa wycena</span>
                  <ArrowRight className="relative w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link to="/realizacje" className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-graphite-700 font-semibold rounded-xl border border-graphite-200 hover:border-brand-orange/30 hover:text-brand-orange transition-all duration-200 text-sm">
                  Zobacz realizacje
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ====== Components ====== */

function RailSegment({ icon, badge, title, description, accentColor, bgColor, borderColor, solidBg }: { icon: React.ReactNode; badge: string; title: string; description: string; accentColor: string; bgColor: string; borderColor: string; solidBg: string }) {
  return (
    <div className="relative flex items-start gap-4 px-5 py-5 hover:bg-graphite-50/30 transition-colors group">
      <div className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${borderColor} group-hover:scale-105 transition-transform duration-200`}
           style={{ background: solidBg }}>
        <span className={accentColor}>{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2.5">
          <h4 className="text-sm font-bold text-graphite-800">{title}</h4>
          <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${accentColor}`} style={{ background: solidBg }}>{badge}</span>
        </div>
        <p className="mt-1 text-xs text-graphite-500 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function TimelineNode({ number, icon, title, description }: { number: string; icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="relative text-center lg:px-4">
      {/* Node circle */}
      <div className="relative z-10 w-16 h-16 mx-auto bg-white border-2 border-graphite-200/80 rounded-2xl flex items-center justify-center shadow-md shadow-graphite-900/[0.06] mb-4 group hover:border-brand-orange/30 transition-colors duration-200">
        <span className="text-brand-orange">{icon}</span>
        {/* Number badge */}
        <span className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-brand-orange to-brand-orange-dark border-2 border-white rounded-lg flex items-center justify-center text-[10px] font-bold text-white shadow-sm">{number}</span>
      </div>
      <h3 className="text-sm font-bold text-graphite-900 mb-1.5">{title}</h3>
      <p className="text-xs text-graphite-500 leading-relaxed max-w-[190px] mx-auto">{description}</p>
    </div>
  );
}

function ValueRow({ icon, title, description, accent, isFirst = false }: { icon: React.ReactNode; title: string; description: string; accent: string; isFirst?: boolean }) {
  return (
    <div className={`relative flex items-center gap-4 px-5 md:px-7 py-5 border-b border-graphite-100/70 last:border-b-0 hover:bg-graphite-50/40 transition-all duration-200 group ${isFirst ? 'bg-gradient-to-r from-brand-orange/[0.02] to-transparent' : ''}`}>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-200 ${isFirst ? 'bg-brand-orange/12 border-brand-orange/20 group-hover:bg-brand-orange/18' : 'bg-brand-orange/8 border-brand-orange/10 group-hover:bg-brand-orange/12'}`}>
        <span className="text-brand-orange">{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className={`text-sm font-bold text-graphite-800 group-hover:text-brand-orange transition-colors ${isFirst ? 'text-graphite-900' : ''}`}>{title}</h4>
        <p className="mt-0.5 text-xs text-graphite-500 leading-relaxed hidden sm:block">{description}</p>
      </div>
      <span className="hidden md:flex items-center gap-1.5 shrink-0">
        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-md ${isFirst ? 'bg-brand-orange/10 text-brand-orange-aa' : 'bg-graphite-50 text-graphite-500'}`}>{accent}</span>
      </span>
    </div>
  );
}

function StatItem({ value, label, icon }: { value: string; label: string; icon: React.ReactNode }) {
  return (
    <div className="relative flex flex-col items-center text-center px-4">
      {/* Subtle glow behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-brand-orange/[0.04] rounded-full blur-xl pointer-events-none" />
      <span className="relative text-brand-orange mb-2">{icon}</span>
      <p className="relative text-3xl md:text-4xl font-bold text-graphite-900 tracking-tight">{value}</p>
      <p className="relative text-xs text-graphite-500 mt-1 font-medium">{label}</p>
    </div>
  );
}

const aboutAccentMap = {
  orange: { bg: "rgba(242,101,34,0.07)", border: "rgba(242,101,34,0.18)", icon: "text-brand-orange" },
  slate:  { bg: "rgba(55,65,81,0.05)",   border: "rgba(55,65,81,0.14)",   icon: "text-graphite-500" },
  green:  { bg: "rgba(34,197,94,0.07)",  border: "rgba(34,197,94,0.20)",  icon: "text-green-600" },
  blue:   { bg: "rgba(59,130,246,0.07)", border: "rgba(59,130,246,0.18)", icon: "text-blue-500" },
} as const;

function AboutTrustCard({ icon, label, sub, accent }: { icon: React.ReactNode; label: string; sub: string; accent: keyof typeof aboutAccentMap }) {
  const a = aboutAccentMap[accent];
  return (
    <div
      className="flex items-center gap-2 px-2.5 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.90), rgba(255,255,255,0.70))",
        border: `1px solid ${a.border}`,
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06), 0 0 0 0.5px rgba(255,255,255,0.8) inset",
      }}
    >
      <span className={`shrink-0 w-6 h-6 rounded-lg flex items-center justify-center ${a.icon}`}
            style={{ background: a.bg }}>
        {icon}
      </span>
      <span className="flex flex-col">
        <span className="text-[11px] font-semibold text-graphite-800 leading-tight">{label}</span>
        <span className="text-[10px] text-graphite-500 leading-tight mt-0.5">{sub}</span>
      </span>
    </div>
  );
}

// ─── Awards section ────────────────────────────────────────────────────────

const AWARDS = [
  {
    src: '/d1.webp',
    label: 'Dyplom mistrzowski',
    tint: 'warm',
  },
  {
    src: '/d2.webp',
    label: 'Wyróżnienie – Produkt Roku 2011',
    tint: 'orange',
  },
  {
    src: '/d3.webp',
    label: 'Nagroda targowa – LUBDOM 2012',
    tint: 'stone',
  },
  {
    src: '/d4.webp',
    label: 'Certyfikat członkostwa – Kominki Polskie',
    tint: 'green',
  },
] as const;

type Tint = (typeof AWARDS)[number]['tint'];

const tintStyles: Record<Tint, { card: React.CSSProperties; border: string; label: string }> = {
  warm: {
    card: { background: 'linear-gradient(160deg, #FFFDF9 0%, #FEF9F2 100%)' },
    border: 'rgba(210,175,120,0.28)',
    label: 'rgba(120,80,30,0.65)',
  },
  orange: {
    card: { background: 'linear-gradient(160deg, #FFFAF5 0%, #FFF3E8 100%)' },
    border: 'rgba(242,101,34,0.22)',
    label: 'rgba(180,70,10,0.70)',
  },
  stone: {
    card: { background: 'linear-gradient(160deg, #FAFAF7 0%, #F4F1EC 100%)' },
    border: 'rgba(160,150,130,0.24)',
    label: 'rgba(80,70,55,0.65)',
  },
  green: {
    card: { background: 'linear-gradient(160deg, #F8FBF7 0%, #EEF6EC 100%)' },
    border: 'rgba(80,160,80,0.22)',
    label: 'rgba(40,100,50,0.65)',
  },
};

function AwardCard({ src, label, tint, onClick }: { src: string; label: string; tint: Tint; onClick: () => void }) {
  const s = tintStyles[tint];
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex flex-col rounded-2xl overflow-hidden text-left transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/50"
      style={{
        ...s.card,
        border: `1px solid ${s.border}`,
        boxShadow: '0 2px 12px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 32px rgba(0,0,0,0.10), 0 3px 8px rgba(0,0,0,0.06)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 12px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)';
      }}
    >
      {/* Image area */}
      <div className="relative flex-1 flex items-center justify-center px-5 pt-5 pb-3" style={{ minHeight: '260px' }}>
        <img
          src={src}
          alt={label}
          width={400}
          height={320}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain drop-shadow-sm"
          style={{ maxHeight: '320px' }}
        />
        {/* Zoom hint */}
        <div className="absolute bottom-3 right-3 w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
             style={{ background: 'rgba(255,255,255,0.88)', backdropFilter: 'blur(8px)', boxShadow: '0 2px 6px rgba(0,0,0,0.12)' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-graphite-600">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>
          </svg>
        </div>
      </div>

      {/* Label */}
      <div className="px-4 pb-4 pt-1 border-t" style={{ borderColor: s.border }}>
        <p className="text-[11px] font-semibold leading-snug" style={{ color: s.label }}>{label}</p>
      </div>
    </button>
  );
}

function AwardLightbox({ src, label, onClose }: { src: string; label: string; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(20,15,10,0.72)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full rounded-2xl overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #FFFDF9, #FEF9F2)',
          boxShadow: '0 32px 80px rgba(0,0,0,0.28), 0 8px 24px rgba(0,0,0,0.14)',
          border: '1px solid rgba(210,175,120,0.30)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 hover:bg-graphite-900/10"
          style={{ background: 'rgba(255,255,255,0.80)', backdropFilter: 'blur(8px)' }}
          aria-label="Zamknij"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-graphite-600">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>

        <div className="p-6">
          <img
            src={src}
            alt={label}
            decoding="async"
            className="w-full h-auto object-contain rounded-lg"
            style={{ maxHeight: '75vh' }}
          />
        </div>

        <div className="px-6 pb-5 pt-1 border-t border-amber-100/60">
          <p className="text-xs font-semibold text-graphite-700">{label}</p>
        </div>
      </div>
    </div>
  );
}

function AwardsSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <section className="relative py-10 md:py-14">
        {/* Warm section glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_60%,rgba(242,101,34,0.04),transparent_70%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 mb-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange-aa mb-2">Potwierdzenie jakości</p>
              <h2 className="text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-graphite-900 leading-tight">Nagrody i certyfikaty</h2>
            </div>
            <p className="text-xs text-graphite-500 max-w-xs leading-relaxed">
              Kliknij dowolny dokument, aby zobaczyć powiększony podgląd.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 lg:gap-5">
            {AWARDS.map((award, i) => (
              <AwardCard
                key={award.src}
                src={award.src}
                label={award.label}
                tint={award.tint}
                onClick={() => setOpen(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {open !== null && (
        <AwardLightbox
          src={AWARDS[open].src}
          label={AWARDS[open].label}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
