import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Upload, X, Phone, Mail, ChevronDown, Shield, Image, MessageSquare, ArrowRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { PAGE_SEO } from '../config/seo';

const fireplaceOptions = [
  { value: 'doradztwo', label: 'Nie wiem – proszę o doradztwo', highlight: true },
  { value: 'air', label: 'Wkład AIR' },
  { value: 'aqua', label: 'Wkład AQUA' },
  { value: 'apz', label: 'APZ' },
  { value: 'montaz', label: 'Kominek z montażem' },
  { value: 'inne', label: 'Inne' },
];

type FormStatus = 'idle' | 'success' | 'error';

export default function Quote() {
  const [selectedType, setSelectedType] = useState('doradztwo');
  const [files, setFiles] = useState<File[]>([]);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<FormStatus>('idle');

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  }

  function removeFile(index: number) {
    setFiles(prev => prev.filter((_, i) => i !== index));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.set('form-name', 'darmowa-wycena');

    fetch('/', {
      method: 'POST',
      body: formData,
    })
      .then(() => setStatus('success'))
      .catch(() => setStatus('error'));
  }

  if (status === 'success') {
    return (
      <main className="min-h-[60vh] flex items-center justify-center px-4 py-20 bg-[var(--page-bg)]">
        <SeoHead page={PAGE_SEO.quote} />
        <div className="max-w-md mx-auto text-center">
          <div className="w-16 h-16 bg-green-50 border border-green-200 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <h1 className="text-2xl font-bold text-graphite-900 mb-3">Dziękujemy!</h1>
          <p className="text-base text-graphite-500 leading-relaxed mb-6">
            Zapytanie zostało wysłane. Odpowiemy na podany email lub telefon.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-orange hover:text-brand-orange-dark transition-colors"
          >
            Wróć na stronę główną
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[var(--page-bg)]">
      <SeoHead page={PAGE_SEO.quote} />
      {/* 1. Form section */}
      <section className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(242,101,34,0.03),transparent_60%)] translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(242,101,34,0.02),transparent_60%)] -translate-x-1/4 translate-y-1/4" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-7 md:py-9">
          <div className="grid lg:grid-cols-[340px_1fr] gap-6 lg:gap-10 items-start">
            {/* Left - Compact guide */}
            <div className="lg:sticky lg:top-24 space-y-4">
              {/* Main info card */}
              <div className="bg-white border border-graphite-100/80 rounded-2xl shadow-premium p-5">
                <h1 className="text-xl sm:text-2xl font-bold text-graphite-900 leading-[1.15] tracking-tight">
                  Darmowa wycena
                  <span className="text-brand-orange"> kominka</span>
                </h1>
                <p className="mt-2.5 text-[13px] text-graphite-500 leading-[1.7]">
                  Opisz swój dom i oczekiwania. Nie musisz znać parametrów technicznych – pomożemy dobrać odpowiedni kierunek.
                </p>

                <div className="grid grid-cols-2 gap-1.5 mt-4">
                  <BenefitChip icon={<Shield className="w-3 h-3" />} text="Bez zobowiązań" />
                  <BenefitChip icon={<Image className="w-3 h-3" />} text="Zdjęcia opcjonalne" />
                  <BenefitChip icon={<MessageSquare className="w-3 h-3" />} text="Doradztwo Robiren" />
                  <BenefitChip icon={<Mail className="w-3 h-3" />} text="Odpowiedź email/tel" />
                </div>
              </div>

              {/* Checklist card */}
              <div className="bg-white border border-graphite-100/80 rounded-2xl shadow-premium p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-graphite-500 mb-3">Co warto przygotować</p>
                <div className="space-y-2">
                  <ChecklistItem text="Kod pocztowy lub miejscowość" />
                  <ChecklistItem text="Zdjęcie miejsca na kominek" optional />
                  <ChecklistItem text="Rzut parteru lub poddasza" optional />
                  <ChecklistItem text="Inspiracja wyglądu" optional />
                  <ChecklistItem text="Opis oczekiwań" />
                </div>
                <p className="mt-3 text-[11px] text-graphite-500 leading-relaxed border-t border-graphite-100/60 pt-3">
                  Zdjęcia i rzuty pomagają, ale nie są wymagane.
                </p>
              </div>

            </div>

            {/* Right - Form */}
            <div>
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-brand-orange/[0.04] via-transparent to-brand-orange/[0.02] rounded-[18px] blur-[3px]" />
                <form
                  onSubmit={handleSubmit}
                  className="relative bg-white border border-graphite-100/80 rounded-2xl p-5 md:p-6 shadow-premium-lg"
                  name="darmowa-wycena"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  encType="multipart/form-data"
                >
                  <input type="hidden" name="form-name" value="darmowa-wycena" />
                  <p hidden><label>Nie wypełniaj: <input name="bot-field" /></label></p>
                  <h2 className="text-base font-bold text-graphite-900 mb-5">Formularz wyceny</h2>

                  {status === 'error' && (
                    <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
                      Wystąpił błąd. Spróbuj ponownie lub skontaktuj się telefonicznie.
                    </div>
                  )}

                  <div className="space-y-4">
                    <FormField label="Imię i nazwisko" required>
                      <input type="text" name="name" required className="form-input" placeholder="Jan Kowalski" />
                    </FormField>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField label="Adres e-mail" required>
                        <input type="email" name="email" required className="form-input" placeholder="jan@example.com" />
                      </FormField>
                      <FormField label="Telefon" required>
                        <input type="tel" name="phone" required className="form-input" placeholder="577 000 000" />
                      </FormField>
                    </div>

                    <FormField label="Adres montażu / kod pocztowy">
                      <input type="text" name="location" className="form-input" placeholder="np. Lublin / 20-423 / okolice" />
                    </FormField>

                    <FormField label="Jaki typ kominka Cię interesuje?" required>
                      <div className="grid sm:grid-cols-2 gap-1.5">
                        {fireplaceOptions.map(opt => (
                          <label
                            key={opt.value}
                            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border cursor-pointer transition-all duration-150 ${
                              selectedType === opt.value
                                ? 'border-brand-orange bg-brand-orange/[0.04] shadow-sm'
                                : 'border-graphite-100 hover:border-graphite-200'
                            } ${opt.highlight && selectedType !== opt.value ? 'border-brand-orange/20' : ''}`}
                          >
                            <input
                              type="radio"
                              name="fireplace_type"
                              value={opt.value}
                              checked={selectedType === opt.value}
                              onChange={() => setSelectedType(opt.value)}
                              className="sr-only"
                            />
                            <span className={`w-3.5 h-3.5 rounded-full border-[1.5px] flex items-center justify-center shrink-0 transition-colors ${
                              selectedType === opt.value ? 'border-brand-orange' : 'border-graphite-300'
                            }`}>
                              {selectedType === opt.value && <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />}
                            </span>
                            <span className={`text-[13px] leading-snug ${selectedType === opt.value ? 'font-semibold text-graphite-900' : 'text-graphite-600'}`}>
                              {opt.label}
                            </span>
                          </label>
                        ))}
                      </div>
                    </FormField>

                    <FormField label="Opis oczekiwań" required>
                      <textarea
                        name="description"
                        required
                        rows={4}
                        className="form-input resize-none"
                        placeholder="Opisz, jaki efekt chcesz osiągnąć, gdzie ma stać kominek, czy zależy Ci na klimacie, ogrzewaniu czy akumulacji."
                      />
                    </FormField>

                    <FormField label="Załączniki (opcjonalne)">
                      <div className="space-y-2">
                        <label className="flex items-center justify-center gap-2 px-4 py-3.5 border border-dashed border-graphite-200 rounded-xl cursor-pointer hover:border-brand-orange/40 hover:bg-brand-orange/[0.02] transition-all duration-200">
                          <Upload className="w-4 h-4 text-graphite-400" />
                          <span className="text-sm text-graphite-500">Dodaj zdjęcia, rzuty lub inspiracje</span>
                          <input
                            type="file"
                            name="attachments"
                            multiple
                            accept="image/*,.pdf"
                            onChange={handleFileChange}
                            className="sr-only"
                          />
                        </label>
                        {files.length > 0 && (
                          <div className="space-y-1.5">
                            {files.map((file, i) => (
                              <div key={i} className="flex items-center justify-between gap-3 px-3 py-2 bg-graphite-50 rounded-lg">
                                <span className="text-xs text-graphite-600 truncate">{file.name}</span>
                                <button type="button" onClick={() => removeFile(i)} className="text-graphite-400 hover:text-red-500 transition-colors">
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </FormField>

                    <div className="pt-1">
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          name="consent"
                          checked={consent}
                          onChange={e => setConsent(e.target.checked)}
                          required
                          className="mt-0.5 w-4 h-4 rounded border-graphite-300 text-brand-orange focus:ring-brand-orange/30 cursor-pointer"
                        />
                        <span className="text-[11px] text-graphite-500 leading-relaxed">
                          Wyrażam zgodę na kontakt w celu obsługi zapytania. Szczegóły w{' '}
                          <a href="/polityka-prywatnosci" className="text-brand-orange hover:text-brand-orange-dark underline">Polityce prywatności</a>.
                        </span>
                      </label>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={!consent}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-orange text-white font-semibold rounded-xl hover:bg-brand-orange-dark transition-all duration-200 shadow-orange-glow hover:shadow-orange-glow-lg hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none text-sm group"
                      >
                        Wyślij zapytanie o wycenę
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                      <p className="mt-2 text-[11px] text-graphite-500">
                        Odpowiemy na email lub telefon. Załączniki nie są wymagane.
                      </p>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Process timeline */}
      <section className="py-4 md:py-5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-graphite-900 text-center mb-5">
            Co dzieje się<span className="text-brand-orange"> po wysłaniu?</span>
          </h2>

          {/* Desktop horizontal timeline */}
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute top-5 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-brand-orange/20 via-brand-orange/30 to-brand-orange/20" />
              <div className="grid grid-cols-3 gap-4">
                <TimelineStep number={1} title="Otrzymujemy zgłoszenie" description="Sprawdzamy przesłane informacje." />
                <TimelineStep number={2} title="Analizujemy potrzeby" description="Typ domu, oczekiwania, miejsce montażu." />
                <TimelineStep number={3} title="Wracamy z odpowiedzią" description="Email lub telefon z propozycją." />
              </div>
            </div>
          </div>

          {/* Mobile vertical timeline */}
          <div className="md:hidden space-y-3">
            <TimelineStepMobile number={1} title="Otrzymujemy zgłoszenie" description="Sprawdzamy przesłane informacje." />
            <TimelineStepMobile number={2} title="Analizujemy potrzeby" description="Typ domu, oczekiwania, miejsce montażu." />
            <TimelineStepMobile number={3} title="Wracamy z odpowiedzią" description="Email lub telefon z propozycją." last />
          </div>
        </div>
      </section>

      {/* 3. Contact strip */}
      <section className="py-3 md:py-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border border-graphite-100/80 rounded-xl px-5 py-3.5 shadow-premium-sm">
            <p className="text-sm font-semibold text-graphite-800">Wolisz porozmawiać?</p>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <a href="tel:577677177" className="inline-flex items-center gap-1.5 font-semibold text-graphite-700 hover:text-brand-orange transition-colors">
                <Phone className="w-3.5 h-3.5 text-brand-orange" /> 577 677 177
              </a>
              <a href="mailto:biuro@robiren.pl" className="inline-flex items-center gap-1.5 font-semibold text-graphite-700 hover:text-brand-orange transition-colors">
                <Mail className="w-3.5 h-3.5 text-brand-orange" /> biuro@robiren.pl
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ */}
      <section className="py-5 md:py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-lg font-bold text-graphite-900 mb-4 text-center">Często zadawane pytania</h2>
            <div className="space-y-2">
              <FaqItem
                question="Czy wycena jest darmowa?"
                answer="Tak, wysłanie zapytania przez formularz jest bezpłatne i niezobowiązujące."
              />
              <FaqItem
                question="Czy muszę dodać zdjęcia?"
                answer="Nie. Zdjęcia, rzuty i inspiracje są opcjonalne. Formularz można wysłać bez załączników."
              />
              <FaqItem
                question="Czy muszę wiedzieć, jaki kominek wybrać?"
                answer='Nie. Możesz wybrać opcję "Nie wiem – proszę o doradztwo", a Robiren pomoże określić najlepszy kierunek.'
              />
              <FaqItem
                question="Co mogę opisać w wiadomości?"
                answer="Warto napisać, gdzie ma znajdować się kominek, jaki efekt chcesz osiągnąć i czy zależy Ci na klimacie, ogrzewaniu czy akumulacji."
              />
              <FaqItem
                question="Czy mogę wysłać sam kod pocztowy zamiast pełnego adresu?"
                answer="Tak. Na start wystarczy miejscowość albo kod pocztowy."
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* --- Components --- */

function BenefitChip({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-2 bg-gradient-to-br from-[#FAFAF7] to-white border border-graphite-100/60 rounded-lg text-[11px] font-medium text-graphite-600 shadow-premium-sm">
      <span className="text-brand-orange shrink-0">{icon}</span>
      {text}
    </span>
  );
}

function ChecklistItem({ text, optional }: { text: string; optional?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <CheckCircle className="w-3.5 h-3.5 text-brand-orange shrink-0" />
      <span className="text-[13px] text-graphite-600">{text}</span>
      {optional && <span className="text-[10px] text-graphite-500 bg-white px-1.5 py-0.5 rounded border border-graphite-100/50">opcjonalne</span>}
    </div>
  );
}

function FormField({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[13px] font-semibold text-graphite-700 mb-1.5">
        {label}
        {required && <span className="text-brand-orange ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

function TimelineStep({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="relative w-10 h-10 bg-white border-2 border-brand-orange/15 rounded-full flex items-center justify-center mx-auto mb-3 shadow-premium-sm">
        <span className="text-sm font-bold text-brand-orange">{number}</span>
      </div>
      <h3 className="text-sm font-semibold text-graphite-800 mb-0.5">{title}</h3>
      <p className="text-[12px] text-graphite-500">{description}</p>
    </div>
  );
}

function TimelineStepMobile({ number, title, description, last }: { number: number; title: string; description: string; last?: boolean }) {
  return (
    <div className="flex items-start gap-3.5">
      <div className="relative flex flex-col items-center">
        <div className="w-8 h-8 bg-white border-2 border-brand-orange/20 rounded-full flex items-center justify-center shadow-sm shrink-0">
          <span className="text-xs font-bold text-brand-orange">{number}</span>
        </div>
        {!last && <div className="w-px h-6 bg-gradient-to-b from-brand-orange/20 to-transparent mt-1" />}
      </div>
      <div className="pt-1">
        <h3 className="text-sm font-semibold text-graphite-800">{title}</h3>
        <p className="text-[12px] text-graphite-500 mt-0.5">{description}</p>
      </div>
    </div>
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
