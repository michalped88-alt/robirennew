import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Clock, Shield, MapPin, ArrowRight, Flame, Award, Truck, ChevronDown, Factory, Leaf, Wrench, Building2, FileText, Droplets, Layers, ExternalLink, Info, User, MapPinned, MessageSquareText, Paperclip, Star, ShieldCheck, CheckCircle, Ruler } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import JsonLd from '../components/JsonLd';
import { PAGE_SEO } from '../config/seo';

export default function Home() {
  return (
    <main className="bg-[var(--page-bg)]">
      <SeoHead page={PAGE_SEO.home} />
      <JsonLd />
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Warm radial glow behind hero graphic */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_72%_45%,rgba(242,101,34,0.08),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_15%_75%,rgba(55,65,81,0.02),transparent)]" />
        {/* Subtle glow behind headline */}
        <div className="absolute top-0 left-0 w-[480px] h-[320px] bg-[radial-gradient(ellipse_60%_50%_at_20%_30%,rgba(242,101,34,0.035),transparent_70%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-16 lg:pt-20 pb-8 md:pb-10 lg:pb-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/80 border border-brand-orange/12 rounded-full shadow-sm backdrop-blur-sm">
                <span className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-pulse" />
                <span className="text-xs font-semibold text-graphite-600 tracking-wide">Producent kominków z Lublina</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-graphite-900 leading-[1.1] tracking-tight">
                Nowoczesne kominki
                <br />
                <span className="text-brand-orange">dopasowane do Twojego domu</span>
              </h1>

              <p className="text-base md:text-[17px] text-graphite-500 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Projektujemy, produkujemy i montujemy kominki oraz wkłady AIR, AQUA i APZ. Doradzimy najlepsze rozwiązanie, przygotujemy darmową wycenę i pomożemy stworzyć bezpieczne źródło ciepła w Twoim domu.
              </p>

              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3 pt-1">
                <Link to="/darmowa-wycena" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-orange text-white font-semibold rounded-xl hover:bg-brand-orange-dark transition-all duration-200 shadow-orange-glow hover:shadow-orange-glow-lg hover:-translate-y-0.5 active:translate-y-0">
                  Darmowa wycena <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/realizacje" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-graphite-700 font-semibold rounded-xl border border-graphite-200 hover:border-graphite-300 shadow-premium-sm hover:shadow-premium transition-all duration-200">
                  Zobacz realizacje
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3">
                <a href="tel:577677177" className="inline-flex items-center gap-2 text-sm text-graphite-500 hover:text-brand-orange transition-colors group">
                  <span className="w-7 h-7 bg-brand-orange/8 rounded-lg flex items-center justify-center group-hover:bg-brand-orange/12 transition-colors">
                    <Phone className="w-3.5 h-3.5 text-brand-orange" />
                  </span>
                  <span>Zadzwoń: <span className="font-semibold text-graphite-700 group-hover:text-brand-orange transition-colors">577 677 177</span></span>
                </a>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-green-200/70 bg-green-50/60"
                     style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  <span className="text-[11px] font-semibold text-green-700 tracking-wide">Bezpłatna wycena · bez zobowiązań</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                <HeroTrustCard
                  icon={<Clock className="w-3.5 h-3.5" />}
                  text="25+ lat doświadczenia"
                  accent="orange"
                />
                <HeroTrustCard
                  icon={<Factory className="w-3.5 h-3.5" />}
                  text="Polski producent"
                  accent="slate"
                />
                <HeroTrustCard
                  icon={<Leaf className="w-3.5 h-3.5" />}
                  text="Zgodne z Ekoprojektem"
                  accent="green"
                />
                <HeroTrustCard
                  icon={<MapPin className="w-3.5 h-3.5" />}
                  text="Lublin i okolice"
                  accent="blue"
                />
              </div>
            </div>

            {/* Right: Visual */}
            <div className="relative lg:pl-4">
              {/* Soft glow behind card */}
              <div className="absolute -inset-4 rounded-3xl pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 70% at 55% 55%, rgba(242,101,34,0.10), transparent 70%)' }} />
              {/* Ghost frame */}
              <div className="absolute inset-0 rounded-2xl translate-x-2 translate-y-2 border border-amber-200/30 pointer-events-none" />

              <div className="relative rounded-2xl overflow-hidden border border-amber-200/50 ring-1 ring-amber-50/80"
                   style={{ boxShadow: '0 20px 56px -10px rgba(242,101,34,0.14), 0 6px 20px -4px rgba(0,0,0,0.08)' }}>
                {/* Corner highlights */}
                <div className="absolute top-0 left-0 w-24 h-24 pointer-events-none z-10" style={{ background: 'radial-gradient(circle at 0% 0%, rgba(255,235,180,0.16), transparent 70%)' }} />
                <div className="absolute bottom-0 right-0 w-24 h-24 pointer-events-none z-10" style={{ background: 'radial-gradient(circle at 100% 100%, rgba(242,101,34,0.09), transparent 70%)' }} />

                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src="/g.webp"
                    alt="Kominek Robiren – nowoczesna zabudowa"
                    width={800}
                    height={600}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: '38% center', transform: 'scale(1.06)', transformOrigin: '38% center' }}
                  />
                  {/* Warm overlay */}
                  <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(251,235,215,0.11) 0%, rgba(242,101,34,0.06) 60%, rgba(180,100,20,0.09) 100%)' }} />
                  {/* Inset soft shadow */}
                  <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: 'inset 0 0 40px 6px rgba(0,0,0,0.12), inset 0 2px 10px 0 rgba(255,255,255,0.16)' }} />
                </div>
              </div>

              {/* Floating badge – glass top-right */}
              <div className="absolute top-4 -right-2 sm:top-6 sm:-right-4 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 border border-white/70"
                   style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', boxShadow: '0 8px 24px -4px rgba(0,0,0,0.12), 0 2px 6px -1px rgba(242,101,34,0.10)' }}>
                <div className="w-8 h-8 bg-brand-orange/10 rounded-lg flex items-center justify-center border border-brand-orange/15">
                  <Flame className="w-3.5 h-3.5 text-brand-orange" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-graphite-800">Darmowa wycena</p>
                  <p className="text-[10px] text-graphite-500">Bez zobowiązań</p>
                </div>
              </div>
              {/* Floating badge – glass bottom-left */}
              <div className="absolute bottom-4 -left-2 sm:bottom-8 sm:-left-4 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 border border-white/70"
                   style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', boxShadow: '0 8px 24px -4px rgba(0,0,0,0.12), 0 2px 6px -1px rgba(242,101,34,0.10)' }}>
                <div className="w-8 h-8 bg-brand-orange/10 rounded-lg flex items-center justify-center border border-brand-orange/15">
                  <Truck className="w-3.5 h-3.5 text-brand-orange" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-graphite-800">Montaż i doradztwo</p>
                  <p className="text-[10px] text-graphite-500">Kompleksowa obsługa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== Dlaczego Robiren ====== */}
      <section className="relative overflow-hidden py-8 md:py-12">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse,rgba(242,101,34,0.025),transparent_65%)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader overline="Zaufanie budowane latami" title="Solidne kominki, sprawdzona technologia i lokalne doradztwo" description="Od lat pomagamy klientom wybrać rozwiązania dopasowane do ich domu, stylu życia i potrzeb grzewczych." />

          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-3.5">
            {/* Featured */}
            <div className="md:col-span-6 lg:col-span-5 lg:row-span-2 relative overflow-hidden bg-gradient-to-br from-[#F4EDE6] via-[#FBF6F0] to-[#FEF9F4] rounded-2xl p-7 flex flex-col justify-between min-h-[300px] border border-brand-orange/8 shadow-sm">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[radial-gradient(circle,rgba(242,101,34,0.06),transparent_70%)]" />
              <div>
                <div className="w-11 h-11 bg-brand-orange/10 rounded-xl flex items-center justify-center mb-4 border border-brand-orange/12">
                  <Clock className="w-5 h-5 text-brand-orange" />
                </div>
                <h3 className="text-xl font-bold text-graphite-900">25+ lat doświadczenia</h3>
              </div>
              <div>
                <p className="text-sm text-graphite-500 leading-relaxed">
                  Firma Robiren od lat rozwija rozwiązania kominkowe dla klientów indywidualnych i partnerów branżowych. Zaufanie klientów jest naszą najlepszą rekomendacją.
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs text-graphite-500">
                  <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                  <span>ul. Piękna 4, Lublin</span>
                </div>
              </div>
            </div>

            {/* Polish producer */}
            <div className="md:col-span-3 lg:col-span-4 bg-white rounded-2xl p-5 border border-graphite-100/80 flex items-center gap-4 shadow-premium-sm hover:shadow-premium hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-12 h-12 shrink-0 bg-gradient-to-br from-brand-orange/10 to-brand-orange/5 rounded-xl flex items-center justify-center border border-brand-orange/10">
                <Factory className="w-5 h-5 text-brand-orange" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-graphite-900">Polski producent</h3>
                <p className="mt-0.5 text-sm text-graphite-500 leading-relaxed">Projektujemy i produkujemy wkłady kominkowe dopasowane do polskich domów.</p>
              </div>
            </div>

            {/* Ekoproject */}
            <div className="md:col-span-3 lg:col-span-3 bg-gradient-to-br from-[#EFF5EF] to-[#F7FAF7] rounded-2xl p-5 border border-[#D4E5D4]/40 relative overflow-hidden">
              <div className="absolute top-2 right-2 opacity-[0.05]">
                <Leaf className="w-14 h-14 text-green-700" />
              </div>
              <div className="relative">
                <div className="w-9 h-9 bg-[#E0EDE0] rounded-lg flex items-center justify-center mb-3">
                  <Leaf className="w-4 h-4 text-green-700" />
                </div>
                <h3 className="text-sm font-bold text-graphite-900">Normy Ekoprojektu</h3>
                <p className="mt-1 text-sm text-graphite-500 leading-relaxed">Kominki zgodne z wymaganiami jakości i efektywności.</p>
              </div>
            </div>

            {/* Doradztwo */}
            <div className="md:col-span-3 lg:col-span-4 bg-white rounded-2xl p-5 border border-graphite-100/80 shadow-premium-sm hover:shadow-premium hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 bg-graphite-50 rounded-lg flex items-center justify-center shrink-0 border border-graphite-100">
                  <Wrench className="w-4 h-4 text-graphite-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-graphite-900">Doradztwo i montaż</h3>
                  <p className="mt-0.5 text-sm text-graphite-500 leading-relaxed">Pomagamy dobrać typ kominka, zaplanować realizację i przejść przez cały proces.</p>
                </div>
              </div>
            </div>

            {/* Salon */}
            <div className="md:col-span-3 lg:col-span-3 bg-white rounded-2xl p-5 border border-graphite-100/80 shadow-premium-sm hover:shadow-premium hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-9 h-9 bg-gradient-to-br from-brand-orange/10 to-brand-orange/5 rounded-lg flex items-center justify-center mb-3 border border-brand-orange/10">
                <Building2 className="w-4 h-4 text-brand-orange" />
              </div>
              <h3 className="text-sm font-bold text-graphite-900">Salon w Lublinie</h3>
              <p className="mt-1 text-sm text-graphite-500 leading-relaxed">Odwiedź naszą siedzibę lub skontaktuj się, by omówić projekt z zespołem.</p>
            </div>

            {/* Wide CTA */}
            <div className="md:col-span-6 lg:col-span-12 relative overflow-hidden bg-gradient-to-r from-white via-white to-[#FEF9F4] rounded-2xl p-5 border border-graphite-100/80 flex flex-col sm:flex-row items-center gap-4 sm:gap-5 shadow-premium">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-[radial-gradient(circle,rgba(242,101,34,0.05),transparent_60%)]" />
              <div className="w-10 h-10 bg-gradient-to-br from-brand-orange/12 to-brand-orange/5 rounded-xl flex items-center justify-center shrink-0 border border-brand-orange/10">
                <FileText className="w-5 h-5 text-brand-orange" />
              </div>
              <div className="flex-1 text-center sm:text-left relative">
                <h3 className="text-sm font-bold text-graphite-900">Darmowa wycena</h3>
                <p className="mt-0.5 text-sm text-graphite-500">Opisz oczekiwania, a pomożemy dobrać rozwiązanie i przygotować wstępną wycenę – bez zobowiązań.</p>
              </div>
              <Link to="/darmowa-wycena" className="relative shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-brand-orange text-white text-sm font-semibold rounded-lg hover:bg-brand-orange-dark transition-all duration-200 shadow-orange-glow hover:shadow-orange-glow-lg hover:-translate-y-0.5">
                Zapytaj o wycenę <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====== Usługi ====== */}
      <section className="relative py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader overline="Rozwiązania Robiren" title="Dobierz kominek do swojego domu" description="Wybierz typ rozwiązania, który najlepiej pasuje do Twoich potrzeb – od klasycznych wkładów powietrznych, przez kominki z płaszczem wodnym, po akumulacyjne paleniska zduńskie." />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* AIR */}
            <Link to="/uslugi" className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-50/80 via-amber-50/40 to-white p-6 border border-orange-100/60 hover:shadow-lg hover:shadow-orange-100/40 transition-all duration-200 lg:row-span-2 flex flex-col justify-between min-h-[280px]">
              <div className="absolute -bottom-4 -right-4 w-28 h-28 opacity-[0.08] group-hover:opacity-[0.14] transition-opacity">
                <Flame className="w-full h-full text-brand-orange" />
              </div>
              <div className="relative">
                <span className="inline-flex items-center px-2.5 py-1 bg-brand-orange/8 border border-brand-orange/12 rounded-md text-[10px] font-bold uppercase tracking-wider text-brand-orange-aa mb-3">Najpopularniejszy</span>
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm border border-orange-100/80">
                  <Flame className="w-4.5 h-4.5 text-brand-orange" />
                </div>
                <h3 className="text-lg font-bold text-graphite-900 group-hover:text-brand-orange transition-colors">Wkłady AIR</h3>
                <p className="mt-1.5 text-sm text-graphite-500 leading-relaxed">Klasyczne wkłady powietrzne do ogrzewania pomieszczeń i stworzenia przytulnego klimatu w domu.</p>
              </div>
              <div className="relative mt-5 pt-3.5 border-t border-orange-200/30">
                <p className="text-xs text-graphite-500 italic">Dla osób szukających klasycznego kominka do salonu.</p>
                <span className="inline-flex items-center gap-1 mt-2.5 text-sm font-semibold text-brand-orange group-hover:gap-1.5 transition-all">Dowiedz się więcej <ArrowRight className="w-3.5 h-3.5" /></span>
              </div>
            </Link>

            {/* AQUA */}
            <Link to="/uslugi" className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-50/60 via-blue-50/20 to-white p-6 border border-sky-100/50 hover:shadow-lg hover:shadow-sky-100/30 transition-all duration-200">
              <div className="absolute top-2 right-2 w-16 h-16 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
                <Droplets className="w-full h-full text-sky-600" />
              </div>
              <div className="relative">
                <span className="inline-flex items-center px-2.5 py-1 bg-sky-50 border border-sky-200/40 rounded-md text-[10px] font-bold uppercase tracking-wider text-sky-700 mb-3">Ciepło dla domu</span>
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm border border-sky-100/80">
                  <Droplets className="w-4.5 h-4.5 text-sky-600" />
                </div>
                <h3 className="text-base font-bold text-graphite-900 group-hover:text-sky-700 transition-colors">Wkłady AQUA</h3>
                <p className="mt-1.5 text-sm text-graphite-500 leading-relaxed">Rozwiązania z płaszczem wodnym, które mogą współpracować z instalacją grzewczą budynku.</p>
                <p className="mt-2 text-xs text-graphite-500 italic">Dla domów z ogrzewaniem centralnym.</p>
              </div>
            </Link>

            {/* APZ */}
            <Link to="/uslugi" className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-50/50 via-stone-50/30 to-white p-6 border border-amber-100/40 hover:shadow-lg hover:shadow-amber-100/30 transition-all duration-200">
              <div className="absolute top-2 right-2 w-16 h-16 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
                <Layers className="w-full h-full text-amber-700" />
              </div>
              <div className="relative">
                <span className="inline-flex items-center px-2.5 py-1 bg-amber-50 border border-amber-200/30 rounded-md text-[10px] font-bold uppercase tracking-wider text-amber-800 mb-3">Akumulacja</span>
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm border border-amber-100/80">
                  <Layers className="w-4.5 h-4.5 text-amber-700" />
                </div>
                <h3 className="text-base font-bold text-graphite-900 group-hover:text-amber-700 transition-colors">Akumulacyjne paleniska zduńskie</h3>
                <p className="mt-1.5 text-sm text-graphite-500 leading-relaxed">Dłuższe oddawanie ciepła i nowoczesne podejście do ogrzewania.</p>
                <p className="mt-2 text-xs text-graphite-500 italic">Dla osób szukających masy cieplnej.</p>
              </div>
            </Link>

            {/* Doradztwo - warm premium panel */}
            <Link to="/uslugi" className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F4EDE6] via-[#FAF5F0] to-white p-6 border border-brand-orange/8 transition-all duration-200 hover:shadow-lg hover:shadow-brand-orange/5 lg:col-span-2">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[radial-gradient(circle,rgba(242,101,34,0.04),transparent_60%)]" />
              <div className="relative flex flex-col sm:flex-row items-start gap-4">
                <div className="w-10 h-10 bg-brand-orange/8 rounded-lg flex items-center justify-center shrink-0 border border-brand-orange/10">
                  <Wrench className="w-4.5 h-4.5 text-brand-orange" />
                </div>
                <div className="flex-1">
                  <span className="inline-flex items-center px-2.5 py-1 bg-brand-orange/6 border border-brand-orange/10 rounded-md text-[10px] font-bold uppercase tracking-wider text-brand-orange-aa mb-2">Od pomysłu do realizacji</span>
                  <h3 className="text-base font-bold text-graphite-900 group-hover:text-brand-orange transition-colors">Doradztwo i montaż</h3>
                  <p className="mt-1.5 text-sm text-graphite-500 leading-relaxed">Pomagamy dobrać rozwiązanie, zaplanować realizację i przejść przez cały proces od pomysłu do gotowego kominka.</p>
                  <p className="mt-2 text-xs text-graphite-500 italic">Dla osób, które chcą przejść od pomysłu do gotowego rozwiązania.</p>
                </div>
                <ArrowRight className="w-4 h-4 text-graphite-300 group-hover:text-brand-orange group-hover:translate-x-0.5 transition-all shrink-0 hidden sm:block mt-1" />
              </div>
            </Link>

            {/* Wkłady niestandardowe */}
            <div className="group relative overflow-hidden rounded-2xl p-6 border transition-all duration-200 lg:col-span-3"
                 style={{ background: 'linear-gradient(135deg, #F8F5F1 0%, #FAF8F5 50%, #FFFFFF 100%)', borderColor: 'rgba(120,113,108,0.18)', boxShadow: '0 1px 6px rgba(0,0,0,0.04)' }}>
              <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.04] pointer-events-none">
                <Ruler className="w-full h-full text-stone-600" />
              </div>
              <div className="relative flex flex-col sm:flex-row items-start gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border"
                     style={{ background: 'rgba(120,113,108,0.07)', borderColor: 'rgba(120,113,108,0.14)' }}>
                  <Ruler className="w-4.5 h-4.5 text-stone-600" />
                </div>
                <div className="flex-1">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider mb-2"
                        style={{ background: 'rgba(120,113,108,0.07)', border: '1px solid rgba(120,113,108,0.13)', color: '#57534e' }}>
                    Na zamówienie
                  </span>
                  <h3 className="text-base font-bold text-graphite-900">Wkłady niestandardowe na zamówienie</h3>
                  <p className="mt-1.5 text-sm text-graphite-500 leading-relaxed">Realizujemy również indywidualne wkłady kominkowe dopasowane do wymiarów, zabudowy i oczekiwań inwestycji.</p>
                  <p className="mt-2 text-xs italic" style={{ color: '#78716c' }}>Dla projektów wymagających nietypowego rozwiązania.</p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-7 text-center text-sm text-graphite-500 max-w-lg mx-auto leading-relaxed">
            Nie wiesz, który typ kominka będzie najlepszy? Na dalszym etapie pomożemy dobrać rozwiązanie do budynku, oczekiwań i sposobu użytkowania.
          </p>
        </div>
      </section>

      {/* ====== Realizacje ====== */}
      <section className="relative py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader overline="Realizacje Robiren" title="Zobacz, jak kominek zmienia wnętrze" description="Od prostych, nowoczesnych zabudów po bardziej rozbudowane projekty – przygotowujemy rozwiązania dopasowane do domu, stylu i oczekiwań klienta." />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="col-span-2 row-span-2">
              <GalleryImage src="/nz.webp" title="Nowoczesna zabudowa kominka" badge="Realizacja" large />
            </div>
            <GalleryImage src="/d.webp" title="Kominek z wnęką na drewno" badge="AIR" />
            <GalleryImage src="/aie.webp" title="Wkład AIR w salonie" badge="AIR" />
            <GalleryImage src="/aqnew.webp" title="Rozwiązanie z płaszczem wodnym" badge="AQUA" />
            <GalleryImage src="/apnew.webp" title="Akumulacyjne palenisko" badge="APZ" />
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/realizacje" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-graphite-700 font-semibold rounded-lg border border-graphite-200 hover:border-brand-orange/30 hover:text-brand-orange hover:shadow-sm transition-all duration-200 text-sm">
              Zobacz wszystkie realizacje <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a href="https://www.facebook.com/superkominki/?locale=pl_PL" target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#1877F2]/80 bg-[#1877F2]/[0.04] border border-[#1877F2]/15 rounded-lg hover:bg-[#1877F2]/[0.07] hover:border-[#1877F2]/25 hover:text-[#1877F2] transition-all duration-200 group">
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              <span>Aktualne realizacje na Facebooku</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#1877F2]/40 group-hover:text-[#1877F2]/70 group-hover:translate-x-0.5 transition-all duration-200" />
            </a>
          </div>
        </div>
      </section>

      {/* ====== Proces wyceny ====== */}
      <section className="relative overflow-hidden py-8 md:py-12">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(242,101,34,0.025),transparent_60%)] -translate-y-1/4 translate-x-1/4" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader overline="Prosty proces" title="Opisz swój pomysł, a my pomożemy dobrać rozwiązanie" description="Nie musisz znać wszystkich parametrów technicznych. Wystarczy kilka informacji o domu, oczekiwaniach i miejscu montażu." />

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
            {/* Timeline */}
            <div className="relative">
              <div className="absolute left-[22px] top-[28px] bottom-[100px] w-px bg-gradient-to-b from-brand-orange/20 via-brand-orange/10 to-transparent hidden md:block" />
              <div className="space-y-5">
                <TimelineStep number={1} title="Wysyłasz zapytanie" description="Wypełniasz krótki formularz i opisujesz, jakiego kominka szukasz." />
                <TimelineStep number={2} title="Dodajesz szczegóły" description="Możesz podać kod pocztowy, typ kominka, oczekiwania oraz opcjonalnie dodać zdjęcia lub rzut pomieszczenia." />
                <TimelineStep number={3} title="Analizujemy potrzeby" description="Na podstawie informacji pomagamy dobrać rozwiązanie pasujące do budynku i sposobu użytkowania." />
                <TimelineStep number={4} title="Otrzymujesz wycenę" description="Otrzymujesz odpowiedź z propozycją kolejnych kroków i wstępnymi informacjami dotyczącymi realizacji." />
              </div>
              <div className="mt-5 ml-0 md:ml-[52px] inline-flex items-center gap-2.5 px-3.5 py-2.5 bg-brand-orange/5 border border-brand-orange/10 rounded-lg">
                <Info className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                <p className="text-xs text-graphite-600 font-medium">Zdjęcia i rzuty są opcjonalne – formularz można wysłać bez załączników.</p>
              </div>
            </div>

            {/* Form mockup - glass panel */}
            <div className="bg-white rounded-2xl p-6 border border-graphite-100/80 shadow-premium-lg">
              <div className="absolute inset-0 rounded-2xl overflow-hidden opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(55,65,81,1) 1px, transparent 1px), linear-gradient(90deg, rgba(55,65,81,1) 1px, transparent 1px)', backgroundSize: '18px 18px' }} />
              <div className="flex items-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full bg-brand-orange/40" />
                <p className="text-xs font-semibold uppercase tracking-wider text-graphite-500">Podgląd formularza</p>
              </div>
              <div className="space-y-2.5">
                <MockField icon={<User className="w-3.5 h-3.5" />} label="Imię i nazwisko" placeholder="Jan Kowalski" />
                <MockField icon={<Phone className="w-3.5 h-3.5" />} label="Telefon" placeholder="577 677 177" />
                <MockField icon={<MapPinned className="w-3.5 h-3.5" />} label="Kod pocztowy" placeholder="20-001" />
                <MockField icon={<Flame className="w-3.5 h-3.5" />} label="Typ kominka" placeholder="AIR / AQUA / APZ" />
                <MockField icon={<MessageSquareText className="w-3.5 h-3.5" />} label="Opis oczekiwań" placeholder="Opisz swoje potrzeby..." tall />
                <MockField icon={<Paperclip className="w-3.5 h-3.5" />} label="Załączniki" placeholder="Opcjonalne – zdjęcia, rzuty" />
              </div>
              <Link to="/darmowa-wycena" className="mt-5 w-full h-11 bg-brand-orange rounded-lg flex items-center justify-center gap-2 shadow-sm shadow-brand-orange/15 hover:bg-brand-orange-dark transition-colors">
                <span className="text-sm font-semibold text-white">Wyślij zapytanie</span>
                <ArrowRight className="w-3.5 h-3.5 text-white/80" />
              </Link>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/darmowa-wycena" className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-orange text-white font-semibold rounded-xl hover:bg-brand-orange-dark transition-all duration-200 shadow-orange-glow hover:shadow-orange-glow-lg hover:-translate-y-0.5">
              Przejdź do darmowej wyceny <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:577677177" className="inline-flex items-center gap-2 text-sm text-graphite-500 hover:text-brand-orange transition-colors">
              <Phone className="w-3.5 h-3.5 text-brand-orange" />
              Wolisz zadzwonić? <span className="font-semibold text-graphite-600">577 677 177</span>
            </a>
          </div>
        </div>
      </section>

      {/* ====== Zaufanie ====== */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#F7F6F3] via-[#FAF9F6] to-[var(--page-bg)]" />
        <div className="absolute top-0 left-1/3 w-[600px] h-[300px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(168,162,158,0.04),transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(120,113,108,0.02),transparent_70%)] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/80 border border-stone-200/50 rounded-full mb-4 backdrop-blur-sm"
                 style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.03)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-stone-600">Sprawdzona firma</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-[2rem] font-bold text-graphite-900 leading-[1.15] tracking-tight">
              Opinie klientów i doświadczenie, które budują zaufanie
            </h2>
            <p className="mt-3 text-[15px] text-graphite-500 leading-relaxed max-w-lg mx-auto">
              Od lat tworzymy rozwiązania kominkowe dla domów i inwestycji. Opinie klientów potwierdzają jakość i doświadczenie marki Robiren.
            </p>
          </div>

          {/* Trust badges row */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-9">
            <TrustBadge text="Opinie z Google" accent="blue" />
            <TrustBadge text="5-gwiazdkowe rekomendacje" accent="amber" />
            <TrustBadge text="Lokalny producent z Lublina" accent="teal" />
            <TrustBadge text="25+ lat doświadczenia" accent="stone" />
          </div>

          {/* Reviews grid */}
          <div className="space-y-4">
            {/* Featured review */}
            <div className="relative bg-gradient-to-br from-white via-white to-[#FAF9F7] border border-stone-200/40 rounded-2xl p-6 overflow-hidden"
                 style={{ boxShadow: '0 4px 24px -6px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.03), inset 0 1px 0 rgba(255,255,255,0.8)' }}>
              <div className="absolute top-0 right-0 w-40 h-40 bg-[radial-gradient(circle,rgba(168,162,158,0.03),transparent_70%)]" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-[radial-gradient(circle,rgba(120,113,108,0.02),transparent_70%)]" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-3.5">
                  <div className="w-11 h-11 bg-gradient-to-br from-stone-50 to-stone-100 rounded-full flex items-center justify-center border border-stone-200/50 ring-2 ring-stone-100/50 ring-offset-2 ring-offset-white"
                       style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                    <span className="text-xs font-bold text-stone-600">LS</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-graphite-800">Luki S.</p>
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (<Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />))}
                      </div>
                      <span className="text-[10px] font-medium text-stone-400">Google</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-graphite-600 leading-relaxed">
                  &ldquo;Bardzo polecam wkłady kominkowe firmy Robiren - spełniają wszystkie oczekiwania, są doskonałym źródłem ciepła. Firma odpowiedzialna z wieloletnim doświadczeniem. Godna polecenia.&rdquo;
                </p>
              </div>
            </div>

            {/* Review cards grid */}
            <div className="grid sm:grid-cols-2 gap-3">
              <ReviewCard initials="KS" name="Karol S." text="Paleniska zduńskie pierwsza klasa. Polecam. Nie ma co przepłacać - w dobrej cenie można mieć naprawdę bardzo dobre urządzenie." />
              <ReviewCard initials="WR" name="Wiktoria R." text="Jestem bardzo zadowolona z kominka, świetnie się sprawdza. Atrakcyjna cena względem konkurencji, solidne i terminowe wykonanie." />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <ReviewCard initials="LS" name="Leszek S." text="Bardzo lubię APZ12 i APZ 15. W połączeniu z akumulacją super działają. Wszyscy klienci, których namówiłem, są zadowoleni." />
              <ReviewCard initials="TT" name="Tomasz T." text="Super obsługa. Wszystkim polecam kominki firmy Robiren." />
            </div>
          </div>

          {/* Google link */}
          <div className="mt-6 text-center">
            <a
              href="https://www.google.com/search?sca_esv=91390b2ecb4203d7&sxsrf=ANbL-n60a_dFAFr2T4lz7Jw_0in7Djbkgw:1780662667953&si=AL3DRZHrmvnFAVQPOO2Bzhf8AX9KZZ6raUI_dT7DG_z0kV2_x8JZEv8a75-s9FUhC4xPHaUTp28L0aXo3YURF3FhEQhp0BcSu8_zK9r7aCVnSq05zxP1I32IXHifyI5Y505Ib1qB6OD8&q=ROBIREN+Opinie&sa=X&ved=2ahUKEwj43aaujfCUAxWtGhAIHZD4J28Q0bkNegQIIBAH&biw=2560&bih=1305&dpr=1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/80 backdrop-blur-sm border border-stone-200/50 rounded-lg text-[13px] font-medium text-stone-500 hover:text-stone-700 hover:border-stone-300 hover:bg-white transition-all duration-200 group"
              style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.04)' }}
            >
              <ExternalLink className="w-3.5 h-3.5 text-stone-400 group-hover:text-stone-600 transition-colors" />
              <span>Zobacz więcej opinii w Google</span>
              <ArrowRight className="w-3.5 h-3.5 text-stone-300 group-hover:text-stone-500 group-hover:translate-x-0.5 transition-all duration-200" />
            </a>
          </div>

          {/* Trust rail */}
          <div className="relative mt-10 bg-white/70 backdrop-blur-sm rounded-xl border border-stone-200/40 px-6 py-4 flex flex-col sm:flex-row items-center justify-around gap-4 sm:gap-0 overflow-hidden"
               style={{ boxShadow: '0 2px 16px -4px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.02)' }}>
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-stone-200/40 to-transparent" />
            <StatChip icon={<Star className="w-4 h-4 fill-amber-400 text-amber-400" />} text="5-gwiazdkowe opinie klientów" accentBg="from-amber-50 to-amber-100/30" accentBorder="border-amber-200/30" />
            <div className="hidden sm:block w-px h-7 bg-gradient-to-b from-transparent via-stone-200/40 to-transparent" />
            <StatChip icon={<MapPin className="w-4 h-4 text-sky-500" />} text="Lokalna firma z Lublina" accentBg="from-sky-50 to-sky-100/30" accentBorder="border-sky-200/30" />
            <div className="hidden sm:block w-px h-7 bg-gradient-to-b from-transparent via-stone-200/40 to-transparent" />
            <StatChip icon={<Layers className="w-4 h-4 text-stone-500" />} text="AIR / AQUA / APZ" accentBg="from-stone-50 to-stone-100/30" accentBorder="border-stone-200/30" />
          </div>
        </div>
      </section>

      {/* ====== FAQ ====== */}
      <section className="relative py-8 md:py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg sm:text-xl font-bold text-graphite-900 text-center mb-6">Często zadawane pytania</h2>
          <div className="space-y-2.5">
            <FaqItem question="Czy wycena jest darmowa?" answer="Tak. Możesz wysłać zapytanie przez formularz, a zespół Robiren pomoże określić kolejne kroki i wstępnie dobrać rozwiązanie." />
            <FaqItem question="Czy muszę dodać zdjęcia?" answer="Nie. Zdjęcia, rzuty lub inspiracje są opcjonalne. Formularz można wysłać również bez załączników." />
            <FaqItem question="Czy muszę wiedzieć, jaki kominek wybrać?" answer="Nie. Możesz opisać swoje oczekiwania, dom i sposób użytkowania, a pomożemy dobrać odpowiednie rozwiązanie." />
            <FaqItem question="Co mogę opisać w wiadomości?" answer="Warto napisać, gdzie ma znajdować się kominek, jaki efekt chcesz osiągnąć i czy zależy Ci na klimacie, ogrzewaniu czy akumulacji." />
            <FaqItem question="Czy mogę wysłać sam kod pocztowy zamiast pełnego adresu?" answer="Tak. Na start wystarczy miejscowość albo kod pocztowy – szczegóły uzgodnimy w kolejnym kontakcie." />
            <FaqItem question="Czym różnią się wkłady AIR, AQUA i APZ?" answer="AIR to klasyczne wkłady powietrzne, AQUA może współpracować z instalacją grzewczą, a APZ to rozwiązania akumulacyjne. Szczegóły dobieramy do konkretnego domu i potrzeb." />
            <FaqItem question="Czy Robiren pomaga w montażu?" answer="Tak, pomagamy przejść przez proces doboru, doradztwa i realizacji. Szczegóły zależą od miejsca montażu oraz wybranego rozwiązania." />
            <FaqItem question="Czy można odwiedzić salon w Lublinie?" answer="Tak. Robiren znajduje się przy ul. Pięknej 4 w Lublinie. Przed wizytą warto skontaktować się telefonicznie." />
          </div>
        </div>
      </section>

      {/* ====== Final CTA ====== */}
      <section className="relative py-8 md:py-12 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse,rgba(242,101,34,0.04),transparent_65%)]" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-white rounded-2xl p-8 md:p-12 text-center border border-graphite-100/80 shadow-premium-xl overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[150px] bg-[radial-gradient(ellipse,rgba(242,101,34,0.04),transparent_70%)]" />
            <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-brand-orange/12 rounded-tl-2xl" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-brand-orange/12 rounded-br-2xl" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-orange/5 border border-brand-orange/10 rounded-full mb-5">
                <Flame className="w-3 h-3 text-brand-orange" />
                <span className="text-xs font-semibold text-graphite-600">Gotowy na pierwszy krok?</span>
              </div>

              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-graphite-900 leading-tight">
                Zaplanuj kominek dopasowany do Twojego domu
              </h2>
              <p className="mt-3 text-sm text-graphite-500 leading-relaxed max-w-md mx-auto">
                Opisz swoje oczekiwania, a pomożemy dobrać odpowiednie rozwiązanie – od typu wkładu po kolejne kroki realizacji.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 border border-green-200/50 rounded-full text-xs font-medium text-green-700">
                  <CheckCircle className="w-3 h-3" /> Bez zobowiązań
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-graphite-50 border border-graphite-100 rounded-full text-xs font-medium text-graphite-600">
                  <Paperclip className="w-3 h-3 text-brand-orange" /> Zdjęcia opcjonalne
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-graphite-50 border border-graphite-100 rounded-full text-xs font-medium text-graphite-600">
                  <ShieldCheck className="w-3 h-3 text-brand-orange" /> Doradztwo Robiren
                </span>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/darmowa-wycena" className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-orange text-white font-semibold rounded-xl hover:bg-brand-orange-dark transition-all duration-200 shadow-orange-glow hover:shadow-orange-glow-lg hover:-translate-y-0.5">
                  Darmowa wycena <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/realizacje" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-graphite-700 font-semibold rounded-xl border border-graphite-200 hover:border-brand-orange/30 hover:text-brand-orange shadow-premium-sm hover:shadow-premium transition-all duration-200 text-sm">
                  Zobacz realizacje
                </Link>
              </div>

              <a href="tel:577677177" className="mt-5 inline-flex items-center gap-2 text-sm text-graphite-500 hover:text-brand-orange transition-colors">
                <Phone className="w-3.5 h-3.5 text-brand-orange" />
                Wolisz porozmawiać? <span className="font-semibold text-graphite-600">577 677 177</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ====== Shared Components ====== */

function SectionHeader({ overline, title, description }: { overline: string; title: string; description: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
      <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-orange-aa mb-3">{overline}</p>
      <h2 className="text-xl sm:text-2xl md:text-[2rem] font-bold text-graphite-900 leading-[1.15] tracking-tight">{title}</h2>
      <p className="mt-3 text-[15px] text-graphite-500 leading-relaxed">{description}</p>
    </div>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`bg-white rounded-xl border transition-all duration-200 ${open ? 'border-graphite-200 shadow-premium-sm' : 'border-graphite-100 hover:border-graphite-200'}`}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left">
        <span className="text-sm font-medium text-graphite-800">{question}</span>
        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-200 ${open ? 'rotate-180 text-brand-orange' : 'text-graphite-400'}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-200 ${open ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="px-5 pb-4 text-sm text-graphite-500 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

function TrustChip({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-2 border border-amber-100/80 rounded-lg transition-all duration-200 hover:-translate-y-px hover:border-amber-200/80 hover:shadow-sm"
         style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', boxShadow: '0 1px 4px rgba(0,0,0,0.06), 0 0 0 0.5px rgba(255,200,130,0.15)' }}>
      <span className="text-brand-orange shrink-0">{icon}</span>
      <span className="text-[11px] font-medium text-graphite-600 leading-tight">{text}</span>
    </div>
  );
}

const accentMap = {
  orange: { bg: 'rgba(242,101,34,0.07)', border: 'rgba(242,101,34,0.18)', icon: 'text-brand-orange', dot: 'bg-brand-orange' },
  slate:  { bg: 'rgba(55,65,81,0.05)',   border: 'rgba(55,65,81,0.14)',   icon: 'text-graphite-500', dot: 'bg-graphite-400' },
  green:  { bg: 'rgba(34,197,94,0.07)',  border: 'rgba(34,197,94,0.20)',  icon: 'text-green-600',    dot: 'bg-green-500' },
  blue:   { bg: 'rgba(59,130,246,0.07)', border: 'rgba(59,130,246,0.18)', icon: 'text-blue-500',     dot: 'bg-blue-400' },
} as const;

function HeroTrustCard({ icon, text, accent }: { icon: React.ReactNode; text: string; accent: keyof typeof accentMap }) {
  const a = accentMap[accent];
  return (
    <div
      className="flex items-center gap-2 px-2.5 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: `linear-gradient(135deg, rgba(255,255,255,0.90), rgba(255,255,255,0.70))`,
        border: `1px solid ${a.border}`,
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        boxShadow: `0 2px 8px rgba(0,0,0,0.06), 0 0 0 0.5px rgba(255,255,255,0.8) inset`,
      }}
    >
      <span className={`shrink-0 w-6 h-6 rounded-lg flex items-center justify-center ${a.icon}`}
            style={{ background: a.bg }}>
        {icon}
      </span>
      <span className="text-[11px] font-semibold text-graphite-700 leading-tight">{text}</span>
    </div>
  );
}

function GalleryPlaceholder({ title, badge, large }: { title: string; badge: string; large?: boolean }) {
  return (
    <div className={`group relative rounded-2xl overflow-hidden ${large ? 'aspect-[4/3] md:aspect-auto md:h-full min-h-[260px]' : 'aspect-[4/3]'} bg-gradient-to-br from-graphite-100/80 via-graphite-50 to-[#F0ECE5] border border-graphite-200/50 shadow-sm hover:shadow-md transition-all duration-200`}>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(55,65,81,1) 1px, transparent 1px), linear-gradient(90deg, rgba(55,65,81,1) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
        <div className={`${large ? 'w-11 h-11' : 'w-8 h-8'} bg-white border border-graphite-200/50 rounded-lg flex items-center justify-center mb-2 shadow-sm`}>
          <Flame className={`${large ? 'w-5 h-5' : 'w-3.5 h-3.5'} text-brand-orange/40 group-hover:text-brand-orange/60 transition-colors`} />
        </div>
        <p className="text-[11px] text-graphite-500 text-center font-medium">Zdjęcie do uzupełnienia</p>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-graphite-700/50 via-graphite-600/20 to-transparent">
        <span className="inline-block text-[9px] font-bold uppercase tracking-wider text-white bg-brand-orange/80 px-1.5 py-0.5 rounded mb-1">{badge}</span>
        <h3 className={`${large ? 'text-xs' : 'text-[11px]'} font-bold text-white leading-snug`}>{title}</h3>
      </div>
    </div>
  );
}

function TimelineStep({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="relative shrink-0">
        <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center border border-graphite-200/60 shadow-sm">
          <span className="text-sm font-bold text-brand-orange">{number}</span>
        </div>
      </div>
      <div className="pt-1.5">
        <h3 className="text-sm font-bold text-graphite-900">{title}</h3>
        <p className="mt-0.5 text-sm text-graphite-500 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function MockField({ icon, label, placeholder, tall }: { icon: React.ReactNode; label: string; placeholder: string; tall?: boolean }) {
  return (
    <div className={`bg-[#F9F8F6] border border-graphite-100 rounded-lg px-3.5 py-2.5 ${tall ? 'min-h-[60px]' : ''}`}>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-graphite-300">{icon}</span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-graphite-500">{label}</span>
      </div>
      <p className="text-xs text-graphite-300 pl-5.5">{placeholder}</p>
    </div>
  );
}

function ReviewCard({ name, initials, text }: { name: string; initials: string; text: string }) {
  return (
    <div className="bg-gradient-to-b from-white to-[#FDFCFB] border border-stone-200/40 rounded-xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-stone-200/70 group"
         style={{ boxShadow: '0 2px 10px -3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.02)' }}>
      <div className="flex items-center gap-2.5 mb-2.5">
        <div className="w-8 h-8 bg-gradient-to-br from-stone-50 to-stone-100 rounded-full flex items-center justify-center border border-stone-200/50 group-hover:border-stone-300/50 transition-colors"
             style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <span className="text-[9px] font-bold text-stone-500">{initials}</span>
        </div>
        <div>
          <p className="text-xs font-semibold text-graphite-700">{name}</p>
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (<Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />))}
            </div>
            <span className="text-[9px] text-stone-400 ml-0.5">Google</span>
          </div>
        </div>
      </div>
      <p className="text-[13px] text-graphite-500 leading-relaxed">&ldquo;{text}&rdquo;</p>
    </div>
  );
}

function TrustBadge({ text, accent = 'stone' }: { text: string; accent?: 'blue' | 'amber' | 'teal' | 'stone' }) {
  const styles = {
    blue: { iconBg: 'from-blue-50 to-blue-100/40', iconBorder: 'border-blue-200/40', iconColor: 'text-blue-500', pillBorder: 'border-blue-100/50' },
    amber: { iconBg: 'from-amber-50 to-amber-100/40', iconBorder: 'border-amber-200/40', iconColor: 'text-amber-500', pillBorder: 'border-amber-100/50' },
    teal: { iconBg: 'from-teal-50 to-teal-100/40', iconBorder: 'border-teal-200/40', iconColor: 'text-teal-500', pillBorder: 'border-teal-100/50' },
    stone: { iconBg: 'from-stone-50 to-stone-100/40', iconBorder: 'border-stone-200/40', iconColor: 'text-stone-500', pillBorder: 'border-stone-200/50' },
  };
  const s = styles[accent];
  return (
    <span className={`inline-flex items-center gap-2 px-3.5 py-2 bg-white border ${s.pillBorder} rounded-full text-[11px] font-medium text-graphite-600 transition-all duration-200 hover:-translate-y-px`}
          style={{ boxShadow: '0 1px 5px rgba(0,0,0,0.04)' }}>
      <span className={`w-4 h-4 bg-gradient-to-br ${s.iconBg} rounded-full flex items-center justify-center border ${s.iconBorder}`}>
        <CheckCircle className={`w-2.5 h-2.5 ${s.iconColor}`} />
      </span>
      {text}
    </span>
  );
}


function StatChip({ icon, text, accentBg, accentBorder }: { icon: React.ReactNode; text: string; accentBg: string; accentBorder: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={`w-8 h-8 bg-gradient-to-br ${accentBg} rounded-lg flex items-center justify-center border ${accentBorder}`}>
        {icon}
      </span>
      <span className="text-sm font-semibold text-graphite-700">{text}</span>
    </div>
  );
}

function GalleryImage({ src, title, badge, large }: { src: string; title: string; badge: string; large?: boolean }) {
  return (
    <div className={`group relative rounded-2xl overflow-hidden ${large ? 'aspect-[4/3] md:aspect-auto md:h-full min-h-[260px]' : 'aspect-[4/3]'} border border-graphite-200/50 shadow-sm hover:shadow-md transition-all duration-200`}>
      <img
        src={src}
        alt={title}
        width={600}
        height={450}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-900/80 via-graphite-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-graphite-700/50 via-graphite-600/20 to-transparent">
        <span className="inline-block text-[9px] font-bold uppercase tracking-wider text-white bg-brand-orange/80 px-1.5 py-0.5 rounded mb-1">{badge}</span>
        <h3 className={`${large ? 'text-xs' : 'text-[11px]'} font-bold text-white leading-snug`}>{title}</h3>
      </div>
    </div>
  );
}

