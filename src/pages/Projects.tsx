import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Droplets, Layers, ArrowRight, Eye, Lightbulb, Wrench, CheckCircle, Image, ExternalLink, X, ChevronLeft, ChevronRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { PAGE_SEO } from '../config/seo';

const FILTERS = ['Wszystkie', 'AIR', 'AQUA', 'APZ'] as const;
type Filter = typeof FILTERS[number];

interface ProjectItem {
  id: string;
  title: string;
  category: 'AIR' | 'AQUA' | 'APZ';
  description: string;
  image?: string;
  focalPoint?: string;
  featured?: boolean;
}

const projects: ProjectItem[] = [
  {
    id: 'air-1',
    title: 'Wkład AIR – salon z widokiem',
    category: 'AIR',
    description: 'Narożny wkład powietrzny w otwartej strefie dziennej z panoramicznym widokiem na ogród.',
    image: '/air1.webp',
    focalPoint: 'object-[center_52%]',
    featured: true,
  },
  {
    id: 'air-2',
    title: 'Wkład AIR – loft industrialny',
    category: 'AIR',
    description: 'Minimalistyczny wkład z betonową obudową i składowanym drewnem w niszy.',
    image: '/air2.webp',
    focalPoint: 'object-[center_55%]',
  },
  {
    id: 'air-3',
    title: 'Wkład AIR – skandynawski klimat',
    category: 'AIR',
    description: 'Narożny wkład AIR w jasnym wnętrzu z widokiem na zaśnieżony las.',
    image: '/air3.webp',
    focalPoint: 'object-[center_58%]',
  },
  {
    id: 'air-4',
    title: 'Wkład AIR – naturalny styl japandi',
    category: 'AIR',
    description: 'Wkład AIR z tynkowaną obudową w jasnym, minimalistycznym wnętrzu z roślinami.',
    image: '/aie.webp',
    focalPoint: 'object-[center_50%]',
  },
  {
    id: 'air-5',
    title: 'Wkład AIR – klasyczny salon',
    category: 'AIR',
    description: 'Tradycyjny wkład AIR z drewnianą nadstawą i panoramiczną szybą z żywym ogniem.',
    image: '/d.webp',
    focalPoint: 'object-[center_55%]',
  },
  {
    id: 'air-6',
    title: 'Wkład AIR – narożny przy schodach',
    category: 'AIR',
    description: 'Narożny wkład AIR w reprezentacyjnym salonie ze szklaną klatką schodową i widokiem na zachód słońca.',
    image: '/nz.webp',
    focalPoint: 'object-[38%_58%]',
  },
  {
    id: 'aqua-1',
    title: 'Kominek AQUA z płaszczem wodnym',
    category: 'AQUA',
    description: 'Kominek z większą funkcją użytkową dla domu.',
  },
  {
    id: 'aqua-2',
    title: 'AQUA – trójstronny wkład panoramiczny',
    category: 'AQUA',
    description: 'Wkład AQUA z panoramiczną szybą trójstronną w otwartej strefie dziennej z jadalnią.',
    image: '/aqnew.webp',
    focalPoint: 'object-[55%_58%]',
  },
  {
    id: 'aqua-3',
    title: 'AQUA – narożny wkład z półkami',
    category: 'AQUA',
    description: 'Narożny wkład wodny w wysokiej zabudowie tynkowanej z wbudowaną niszą na drewno.',
    image: '/aq1.webp',
    focalPoint: 'object-[45%_65%]',
  },
  {
    id: 'aqua-4',
    title: 'AQUA – dwustronny w kolumnie',
    category: 'AQUA',
    description: 'Dwustronny wkład AQUA w wolnostojącej kolumnie z czarną podstawą, widoczny z dwóch stref.',
    image: '/aq2.webp',
    focalPoint: 'object-[48%_68%]',
  },
  {
    id: 'apz-1',
    title: 'Akumulacyjne palenisko zduńskie',
    category: 'APZ',
    description: 'Rozwiązanie nastawione na dłuższe oddawanie ciepła.',
  },
  {
    id: 'apz-2',
    title: 'APZ – minimalistyczna wnęka w tynku',
    category: 'APZ',
    description: 'Wkład akumulacyjny wpuszczony w gładką ścianę tynkowaną w jasnym salonie japandi.',
    image: '/ap1.webp',
    focalPoint: 'object-[55%_55%]',
  },
  {
    id: 'apz-3',
    title: 'APZ – zabudowa z podświetleniem LED',
    category: 'APZ',
    description: 'Palenisko akumulacyjne w białej zabudowie z listwą LED i niszami dekoracyjnymi.',
    image: '/ap2.webp',
    focalPoint: 'object-[42%_52%]',
  },
  {
    id: 'apz-4',
    title: 'APZ – klasyczny piec kaflowy',
    category: 'APZ',
    description: 'Tradycyjny piec kaflowy z ręcznie malowaną dekoracją kwiatową w stylu regionalnym.',
    image: '/ap3.webp',
    focalPoint: 'object-[62%_62%]',
  },
  {
    id: 'apz-5',
    title: 'APZ – nowoczesna wieża akumulacyjna',
    category: 'APZ',
    description: 'Wysoki piec akumulacyjny z okładziną drewnianą i czarnym korpusem w nowoczesnym salonie.',
    image: '/ap4.webp',
    focalPoint: 'object-[35%_58%]',
  },
  {
    id: 'apz-6',
    title: 'APZ – wolnostojący słup z ambientem',
    category: 'APZ',
    description: 'Palenisko akumulacyjne w wolnostojącym filarze tynkowanym z podświetleniem LED przy podłodze i suficie.',
    image: '/ap5.webp',
    focalPoint: 'object-[38%_65%]',
  },
  {
    id: 'apz-7',
    title: 'APZ – wysoka zabudowa z niszą',
    category: 'APZ',
    description: 'Masywna kolumna akumulacyjna w okładzinie kamiennej z dekoracyjną niszą i wkładem w dolnej partii.',
    image: '/ap6.webp',
    focalPoint: 'object-[60%_68%]',
  },
];

const categoryStyle: Record<'AIR' | 'AQUA' | 'APZ', { badge: string; icon: React.ReactNode; bg: string; border: string; glow: string }> = {
  AIR: {
    badge: 'text-amber-700 bg-amber-50 border-amber-200/60',
    icon: <Flame className="w-3.5 h-3.5" />,
    bg: 'from-orange-50/50 via-amber-50/30 to-[#F5F0E8]',
    border: 'rgba(220,155,60,0.28)',
    glow: 'rgba(242,101,34,0.06)',
  },
  AQUA: {
    badge: 'text-sky-700 bg-sky-50 border-sky-200/60',
    icon: <Droplets className="w-3.5 h-3.5" />,
    bg: 'from-sky-50/50 via-blue-50/30 to-[#EEF4FA]',
    border: 'rgba(147,197,253,0.35)',
    glow: 'rgba(56,189,248,0.06)',
  },
  APZ: {
    badge: 'text-amber-800 bg-amber-50/80 border-amber-200/50',
    icon: <Layers className="w-3.5 h-3.5" />,
    bg: 'from-amber-50/50 via-[#FAF5E8]/40 to-[#F5EFE0]',
    border: 'rgba(196,155,70,0.28)',
    glow: 'rgba(217,119,6,0.05)',
  },
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>('Wszystkie');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeFilter === 'Wszystkie'
    ? projects.filter(p => !!p.image)
    : projects.filter(p => p.category === activeFilter && !!p.image);

  const openLightbox = useCallback((index: number) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  return (
    <main className="bg-[var(--page-bg)]">
      <SeoHead page={PAGE_SEO.projects} />

      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-[var(--page-bg)]">
        {/* Warm ambient glows */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_68%_42%,rgba(242,101,34,0.08),transparent_65%)] pointer-events-none" />
        <div className="absolute top-0 left-0 w-[420px] h-[300px] bg-[radial-gradient(ellipse_55%_50%_at_12%_25%,rgba(242,101,34,0.04),transparent_70%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* Left text */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-brand-orange/15 rounded-full shadow-sm">
                <Eye className="w-3.5 h-3.5 text-brand-orange" />
                <span className="text-[11px] font-semibold text-graphite-600 uppercase tracking-wider">Realizacje Robiren</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-[2.5rem] font-bold text-graphite-900 leading-[1.13] tracking-tight">
                Zobacz kominki w prawdziwych
                <span className="text-brand-orange"> wnętrzach i wizualizacjach</span>
              </h1>

              <p className="text-[15px] text-graphite-500 leading-[1.72] max-w-sm">
                Przeglądaj przykłady wkładów AIR, AQUA i APZ oraz inspiracje, które pomagają zaplanować własny kominek.
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <HeroChip icon={<Image className="w-3.5 h-3.5 text-brand-orange" />} text="Realizacje i wizualizacje" />
                <HeroChip icon={<Flame className="w-3.5 h-3.5 text-brand-orange" />} text="AIR / AQUA / APZ" />
                <HeroChip icon={<ExternalLink className="w-3.5 h-3.5 text-brand-orange" />} text="Aktualizacje z Facebooka" />
              </div>
            </div>

            {/* Right – premium showcase collage */}
            <div className="lg:col-span-7">
              {/* Outer panel – no white frame, soft warm surface */}
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: 'linear-gradient(145deg, rgba(250,244,232,0.55), rgba(244,238,224,0.4))',
                  boxShadow: '0 12px 48px rgba(100,60,20,0.12), 0 3px 10px rgba(0,0,0,0.06)',
                  padding: '2px',
                }}
              >
                <div className="rounded-2xl overflow-hidden flex gap-1.5" style={{ height: '360px', background: 'transparent' }}>

                  {/* Dominant left – AIR */}
                  <div className="flex-[11] min-w-0">
                    <ShowcaseTile
                      category="AIR"
                      label="Wkład AIR"
                      position="object-[center_38%]"
                      chipStyle="bg-amber-50/90 text-amber-700 border-amber-200/70"
                      className="h-full"
                      roundedClass="rounded-l-xl rounded-r-sm"
                    />
                  </div>

                  {/* Right column – AQUA + APZ */}
                  <div className="flex-[9] flex flex-col gap-1.5 min-w-0">
                    <ShowcaseTile
                      category="AQUA"
                      label="Kominek AQUA"
                      position="object-[center_42%]"
                      chipStyle="bg-sky-50/90 text-sky-700 border-sky-200/60"
                      className="flex-1"
                      roundedClass="rounded-tr-xl rounded-bl-sm rounded-br-sm rounded-tl-sm"
                    />
                    <ShowcaseTile
                      category="APZ"
                      label="Palenisko APZ"
                      position="object-[center_38%]"
                      chipStyle="bg-[#FBF5E6]/90 text-amber-800 border-amber-200/50"
                      className="flex-1"
                      roundedClass="rounded-br-xl rounded-tl-sm rounded-tr-sm rounded-bl-sm"
                    />
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Filters */}
      <section className="py-4 border-b border-graphite-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                  activeFilter === f
                    ? 'bg-brand-orange text-white border-brand-orange shadow-sm shadow-brand-orange/20'
                    : 'bg-white text-graphite-600 border-graphite-200/70 hover:border-brand-orange/25 hover:text-graphite-800 hover:shadow-sm'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Gallery grid */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-graphite-500 text-sm">Brak realizacji w wybranej kategorii.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((project, idx) => (
                <PortfolioCard
                  key={project.id}
                  project={project}
                  onClick={() => openLightbox(idx)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <Lightbox
          project={filtered[lightboxIndex]}
          total={filtered.length}
          current={lightboxIndex}
          onClose={closeLightbox}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}

      {/* 4. Od pomysłu do gotowego kominka */}
      <section className="relative py-6 md:py-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-50/15 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-200/40 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-graphite-900 leading-tight">
              Od pomysłu do
              <span className="text-brand-orange"> gotowego kominka</span>
            </h2>
            <p className="mt-3 text-[15px] text-graphite-500 leading-[1.7]">
              Wizualizacje pomagają wyobrazić sobie efekt, a realizacja zamienia projekt w prawdziwy element domu.
            </p>
          </div>

          {/* Before / After */}
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-10">
            {/* Wizualizacja */}
            <div
              className="rounded-2xl overflow-hidden border"
              style={{
                background: 'linear-gradient(160deg, #FFFFFF, #F8F5F0)',
                borderColor: 'rgba(180,175,160,0.30)',
                boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
              }}
            >
              <div className="px-4 py-2.5 flex items-center gap-2 border-b" style={{ borderColor: 'rgba(180,175,160,0.20)', background: 'rgba(245,243,238,0.60)' }}>
                <div className="w-2 h-2 rounded-full bg-graphite-300" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-graphite-500">Wizualizacja</span>
                <span className="ml-auto text-[9px] font-semibold text-graphite-400 bg-white/70 px-1.5 py-0.5 rounded border border-graphite-100">PRZED</span>
              </div>
              <BeforeAfterSlot label="Projekt kominka" />
            </div>

            {/* Realizacja */}
            <div
              className="rounded-2xl overflow-hidden border"
              style={{
                background: 'linear-gradient(160deg, #FFFFFF, #FFF8F0)',
                borderColor: 'rgba(242,101,34,0.20)',
                boxShadow: '0 4px 16px rgba(242,101,34,0.06), 0 1px 4px rgba(0,0,0,0.04)',
              }}
            >
              <div className="px-4 py-2.5 flex items-center gap-2 border-b" style={{ borderColor: 'rgba(242,101,34,0.12)', background: 'rgba(255,247,237,0.60)' }}>
                <div className="w-2 h-2 rounded-full bg-brand-orange" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-orange-aa">Realizacja</span>
                <span className="ml-auto text-[9px] font-semibold text-brand-orange bg-brand-orange/8 px-1.5 py-0.5 rounded border border-brand-orange/15">PO</span>
              </div>
              <BeforeAfterSlot label="Gotowy kominek" warm />
            </div>
          </div>

          {/* Process steps */}
          <div className="relative max-w-2xl mx-auto">
            <div className="hidden md:block absolute top-[26px] left-[calc(16.67%+26px)] right-[calc(16.67%+26px)] h-px bg-gradient-to-r from-brand-orange/20 via-brand-orange/10 to-brand-orange/20" />
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-0">
              <div className="flex-1 flex justify-center">
                <ProcessStep icon={<Lightbulb className="w-5 h-5" />} step={1} label="Pomysł i inspiracja" />
              </div>
              <div className="md:hidden h-5 w-px bg-gradient-to-b from-brand-orange/20 to-brand-orange/5" />
              <div className="flex-1 flex justify-center">
                <ProcessStep icon={<Wrench className="w-5 h-5" />} step={2} label="Dobór i projekt" />
              </div>
              <div className="md:hidden h-5 w-px bg-gradient-to-b from-brand-orange/20 to-brand-orange/5" />
              <div className="flex-1 flex justify-center">
                <ProcessStep icon={<CheckCircle className="w-5 h-5" />} step={3} label="Realizacja" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Facebook */}
      <section className="py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl px-6 py-5 border"
            style={{
              background: 'linear-gradient(135deg, rgba(24,119,242,0.04) 0%, rgba(24,119,242,0.02) 50%, rgba(255,255,255,0.98) 100%)',
              borderColor: 'rgba(24,119,242,0.18)',
              boxShadow: '0 2px 12px rgba(24,119,242,0.06), 0 1px 3px rgba(0,0,0,0.04)',
            }}
          >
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
              <p className="text-xs text-graphite-500 mt-0.5">Na profilu Robiren znajdziesz więcej zdjęć z bieżących prac i gotowych zabudów.</p>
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

      {/* 6. Final CTA */}
      <section className="relative py-6 md:py-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[radial-gradient(ellipse,rgba(242,101,34,0.05),transparent_60%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative rounded-2xl border overflow-hidden px-6 sm:px-10 md:px-14 py-8 md:py-12"
            style={{
              background: 'linear-gradient(160deg, #FFFFFF 0%, #FFFCF5 55%, #FFF8EC 100%)',
              borderColor: 'rgba(220,165,70,0.22)',
              boxShadow: '0 8px 32px rgba(242,101,34,0.07), 0 2px 8px rgba(0,0,0,0.05)',
            }}
          >
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />
            <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-brand-orange/10 rounded-tl-2xl" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-brand-orange/10 rounded-br-2xl" />

            <div className="relative max-w-2xl mx-auto text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-graphite-900 leading-tight">
                Masz inspirację na
                <span className="text-brand-orange"> własny kominek?</span>
              </h2>
              <p className="mt-3 text-[15px] text-graphite-500 leading-[1.7] max-w-lg mx-auto">
                Wyślij zapytanie i opisz, jaki efekt chcesz osiągnąć – zdjęcia i inspiracje możesz dodać opcjonalnie.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/darmowa-wycena"
                  className="relative inline-flex items-center gap-2 px-8 py-4 bg-brand-orange text-white font-semibold rounded-xl hover:bg-brand-orange-dark transition-all duration-300 shadow-orange-glow hover:shadow-orange-glow-lg hover:-translate-y-0.5 group"
                >
                  <span className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                  <span className="relative">Darmowa wycena</span>
                  <ArrowRight className="relative w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/uslugi"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-graphite-700 font-semibold rounded-xl border border-graphite-200 hover:border-brand-orange/30 hover:text-brand-orange hover:shadow-md transition-all duration-300"
                >
                  Zobacz usługi
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

/* --- Components --- */

function HeroChip({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-2 bg-white/80 backdrop-blur-sm border border-graphite-100/80 rounded-xl shadow-sm text-[11px] font-medium text-graphite-600">
      {icon}
      {text}
    </span>
  );
}

const showcaseImages: Record<'AIR' | 'AQUA' | 'APZ', string> = {
  AIR:  '/air1.webp',
  AQUA: '/aq.webp',
  APZ:  '/apnew.webp',
};

function ShowcaseTile({ category, label, position, chipStyle, roundedClass, className }: { category: 'AIR' | 'AQUA' | 'APZ'; label: string; position: string; chipStyle: string; roundedClass?: string; className?: string }) {
  const s = categoryStyle[category];
  return (
    <div
      className={`relative overflow-hidden group ${roundedClass ?? 'rounded-xl'} ${className ?? ''}`}
      style={{ minHeight: 0 }}
    >
      <img
        src={showcaseImages[category]}
        alt={label}
        width={600}
        height={400}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover ${position} group-hover:scale-[1.04] transition-transform duration-700 ease-out`}
      />
      {/* Very subtle vignette – only bottom for chip legibility */}
      <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
      {/* Category chip – bottom-left, premium */}
      <div className="absolute bottom-2.5 left-2.5">
        <span className={`inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-lg border backdrop-blur-sm shadow-sm ${chipStyle}`}>
          {s.icon} {label}
        </span>
      </div>
    </div>
  );
}

function PortfolioCard({ project, onClick }: { project: ProjectItem; onClick: () => void }) {
  const s = categoryStyle[project.category];
  return (
    <div
      className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1"
      style={{
        aspectRatio: '4 / 3',
        border: '1px solid rgba(180,155,110,0.18)',
        boxShadow: '0 3px 16px rgba(80,50,20,0.08), 0 1px 4px rgba(0,0,0,0.04)',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 10px 36px rgba(80,50,20,0.14), 0 2px 8px rgba(0,0,0,0.06)'; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 3px 16px rgba(80,50,20,0.08), 0 1px 4px rgba(0,0,0,0.04)'; }}
      onClick={onClick}
    >
      <img
        src={project.image}
        alt={project.title}
        width={600}
        height={400}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out ${project.focalPoint ?? 'object-center'}`}
      />

      {/* Persistent bottom gradient for title legibility */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/70 via-black/25 to-transparent pointer-events-none" />

      {/* Category chip – top-left */}
      <div className="absolute top-3 left-3">
        <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border shadow-sm backdrop-blur-sm ${s.badge} bg-white/88`}>
          {s.icon} {project.category}
        </span>
      </div>

      {/* Title – bottom */}
      <div className="absolute bottom-0 left-0 right-0 px-4 py-3 pointer-events-none">
        <p className="text-sm font-semibold text-white leading-snug drop-shadow-sm">{project.title}</p>
      </div>
    </div>
  );
}

function Lightbox({
  project,
  total,
  current,
  onClose,
  onPrev,
  onNext,
}: {
  project: ProjectItem;
  total: number;
  current: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const s = categoryStyle[project.category];
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(12,8,4,0.88)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      {/* Panel */}
      <div
        className="relative max-w-4xl w-full mx-4 rounded-2xl overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #1a1512, #211a12)',
          border: '1px solid rgba(255,255,255,0.10)',
          boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Image area */}
        <div className="relative" style={{ aspectRatio: '16/10', background: '#0e0b08' }}>
          <img
            src={project.image}
            alt={project.title}
            decoding="async"
            className="w-full h-full object-contain"
          />

          {/* Prev */}
          {total > 1 && (
            <button
              onClick={onPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(4px)' }}
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
          )}

          {/* Next */}
          {total > 1 && (
            <button
              onClick={onNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(4px)' }}
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          )}

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.20)', backdropFilter: 'blur(4px)' }}
          >
            <X className="w-4 h-4 text-white" />
          </button>

          {/* Counter */}
          {total > 1 && (
            <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white/70" style={{ background: 'rgba(0,0,0,0.40)', backdropFilter: 'blur(4px)' }}>
              {current + 1} / {total}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 flex items-center gap-3" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${s.badge}`}>
            {s.icon} {project.category}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white/90 truncate">{project.title}</p>
            <p className="text-xs text-white/45 mt-0.5 truncate">{project.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function BeforeAfterSlot({ label, warm = false }: { label: string; warm?: boolean }) {
  return (
    <div
      className="aspect-[4/3] flex flex-col items-center justify-center gap-2 relative"
      style={{
        background: warm
          ? 'linear-gradient(160deg, rgba(255,247,237,0.60), rgba(255,252,244,0.50))'
          : 'linear-gradient(160deg, rgba(245,242,237,0.70), rgba(238,235,228,0.50))',
      }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center border shadow-sm"
        style={{
          background: warm ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.65)',
          borderColor: warm ? 'rgba(242,101,34,0.15)' : 'rgba(180,175,160,0.30)',
        }}
      >
        {warm ? <Flame className="w-5 h-5 text-brand-orange/50" /> : <Eye className="w-5 h-5 text-graphite-400/50" />}
      </div>
      <p className="text-[11px] text-graphite-500 font-medium">{label}</p>
    </div>
  );
}

function ProcessStep({ icon, step, label }: { icon: React.ReactNode; step: number; label: string }) {
  return (
    <div className="relative flex flex-col items-center gap-2.5">
      <div
        className="relative w-12 h-12 rounded-2xl flex items-center justify-center"
        style={{
          background: 'linear-gradient(160deg, #FFFFFF, #FFF8F0)',
          border: '1.5px solid rgba(220,165,70,0.25)',
          boxShadow: '0 2px 10px rgba(242,101,34,0.07), 0 1px 3px rgba(0,0,0,0.05)',
        }}
      >
        <span className="text-brand-orange">{icon}</span>
        <span className="absolute -top-2 -right-2 w-5 h-5 bg-gradient-to-br from-brand-orange to-brand-orange-dark text-white text-[10px] font-bold rounded-md flex items-center justify-center shadow-sm border-2 border-white">
          {step}
        </span>
      </div>
      <p className="text-xs font-semibold text-graphite-700 text-center max-w-[110px]">{label}</p>
    </div>
  );
}
