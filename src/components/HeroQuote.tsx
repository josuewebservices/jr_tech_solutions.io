import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  HelpCircle,
  Laptop,
  MessageCircle,
  Search,
  Smartphone,
  Tablet,
  Terminal
} from 'lucide-react';
import {
  BRANDS_BY_DEVICE,
  BUSINESS,
  DEVICE_LABELS,
  ISSUES_BY_DEVICE,
  openWhatsAppSafe,
  waLink,
  type DeviceType
} from '../data/catalog';
import { submitPublicLead } from '../lib/firebase';
import { useWorkshopStatus } from '../hooks/useWorkshopStatus';
import workbenchImg from '../assets/workbench.webp';

export interface QuotePreset {
  device: DeviceType;
  issueLabel?: string;
  nonce: number;
}

interface HeroQuoteProps {
  preset: QuotePreset | null;
  onOpenTracker: () => void;
}

const DEVICE_TABS: Array<{
  id: DeviceType;
  label: string;
  Icon: React.FC<{ className?: string }>;
}> = [
  { id: 'phone', label: 'Celular', Icon: Smartphone },
  { id: 'computer', label: 'Laptop / PC', Icon: Laptop },
  { id: 'tablet', label: 'Tablet', Icon: Tablet },
  { id: 'software', label: 'Sistemas', Icon: Terminal }
];

export const HeroQuote: React.FC<HeroQuoteProps> = ({ preset, onOpenTracker }) => {
  const [device, setDevice] = useState<DeviceType>('phone');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [issueLabel, setIssueLabel] = useState('');
  const [customIssue, setCustomIssue] = useState('');
  const [validationError, setValidationError] = useState('');
  const [lastWaUrl, setLastWaUrl] = useState<string | null>(null);

  const customInputRef = useRef<HTMLInputElement>(null);
  const openStatus = useWorkshopStatus();

  useEffect(() => {
    if (!preset) return;
    setDevice(preset.device);
    setBrand('');
    setCustomIssue('');
    setIssueLabel(preset.issueLabel || '');
    setValidationError('');
    setLastWaUrl(null);
  }, [preset]);

  const currentIssues = ISSUES_BY_DEVICE[device];
  const selectedIssueObj = currentIssues.find((item) => item.label === issueLabel);
  const activeIssue = customIssue.trim() || issueLabel;
  const hasSelection = Boolean(activeIssue);

  const handleSelectDevice = (next: DeviceType) => {
    setDevice(next);
    setBrand('');
    setIssueLabel('');
    setCustomIssue('');
    setValidationError('');
    setLastWaUrl(null);
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeIssue) {
      setValidationError('Elige una falla de la lista o cuéntanos brevemente qué le pasa a tu equipo.');
      customInputRef.current?.focus();
      return;
    }

    setValidationError('');
    const message = [
      `Hola *${BUSINESS.name}*, quiero cotizar y recibir orientación para:`,
      ``,
      `• Equipo: ${DEVICE_LABELS[device]}`,
      brand ? `• Marca / Sistema: ${brand}` : '',
      model.trim() ? `• Modelo exacto: ${model.trim()}` : '',
      `• Falla / Servicio: ${activeIssue}`,
      selectedIssueObj ? `• Tiempo de referencia: ${selectedIssueObj.turnaround}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    const url = waLink(message);
    setLastWaUrl(url);
    openWhatsAppSafe(url);

    await submitPublicLead({
      deviceType: device,
      brand: brand || 'No especificada',
      model: model.trim(),
      issue: activeIssue
    });
  };

  const guidanceUrl = waLink(
    `Hola ${BUSINESS.name}, tengo un problema con mi ${DEVICE_LABELS[device].toLowerCase()} pero no sé exactamente qué falla tiene. ¿Me pueden orientar?`
  );

  return (
    <section id="inicio" className="surface-grain pt-6 pb-12 sm:pt-9 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-7 lg:gap-9 items-start">
        {/* Left column: Value proposition + editorial workbench visual */}
        <div className="lg:col-span-6 min-w-0 space-y-5">
          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
              El Alto, La Paz · Hardware y Sistemas
            </p>
            <h1 className="font-display text-3xl sm:text-[2.7rem] font-bold text-[#0F172A] leading-[1.06]">
              Repuestos de alta calidad y orientación clara para tu equipo.
            </h1>
            <p className="text-[#475569] text-base leading-relaxed max-w-xl">
              Reparamos celulares, laptops, tablets y sistemas. Te explicamos exactamente qué tiene
              tu dispositivo antes de empezar y lo probamos al 100% contigo al entregar.
            </p>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
            <img
              src={workbenchImg}
              alt="Banco de trabajo técnico de Jr Tech Solutions con laptop, smartphone, SSD NVMe y herramientas de precisión"
              width={1400}
              height={788}
              className="w-full h-48 sm:h-56 object-cover"
              loading="eager"
            />
            <figcaption className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] border-t border-slate-100">
              <span className="inline-flex items-center gap-2 font-semibold text-[#0F172A]">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    openStatus.isOpen ? 'bg-[#16A34A]' : 'bg-slate-400'
                  }`}
                />
                {openStatus.headline}
              </span>
              <a
                href="#horarios"
                className="font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
              >
                Ver horarios
              </a>
            </figcaption>
          </figure>

          <dl className="grid grid-cols-3 gap-3 border-t border-slate-200/90">
            <div className="pt-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#475569]">Repuestos</dt>
              <dd className="font-display font-bold text-sm sm:text-base text-[#0F172A] mt-0.5">Alta calidad</dd>
            </div>
            <div className="pt-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#475569]">Asesoría</dt>
              <dd className="font-display font-bold text-sm sm:text-base text-[#0F172A] mt-0.5">Guía clara</dd>
            </div>
            <div className="pt-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#475569]">Al retirar</dt>
              <dd className="font-display font-bold text-sm sm:text-base text-[#0F172A] mt-0.5">Prueba 100%</dd>
            </div>
          </dl>
        </div>

        {/* Right column: Single integrated interactive quote builder */}
        <div id="cotizador" className="lg:col-span-6 min-w-0 scroll-mt-24">
          <form
            onSubmit={handleQuoteSubmit}
            noValidate
            className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_14px_38px_-16px_rgba(15,23,42,0.12)] p-5 space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display font-bold text-xl text-[#0F172A]">
                  Cotiza o pide orientación
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                  Te confirmamos costo, calidad del repuesto y tiempo por WhatsApp.
                </p>
              </div>
              <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] shrink-0">
                Sin compromiso
              </span>
            </div>

            {/* Step 1: Device selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#475569]">
                1. ¿Qué equipo tienes?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {DEVICE_TABS.map(({ id, label, Icon }) => {
                  const active = device === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSelectDevice(id)}
                      className={`flex items-center justify-center sm:flex-col gap-2 sm:gap-1 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                        active
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-[#F7F8FA] text-[#0F172A] border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Issue selector (time + quality tag, zero price friction) */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#475569]">
                2. ¿Qué necesitas resolver?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentIssues.map((iss) => {
                  const active = issueLabel === iss.label;
                  return (
                    <button
                      key={iss.id}
                      type="button"
                      onClick={() => {
                        setIssueLabel(iss.label);
                        setCustomIssue('');
                        setValidationError('');
                        setLastWaUrl(null);
                      }}
                      className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                        active
                          ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#0F172A]'
                          : 'bg-white border-slate-200 hover:border-slate-400 text-[#0F172A]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold leading-snug">{iss.label}</span>
                        {active && <Check className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />}
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="text-[#475569] inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {iss.turnaround}
                        </span>
                        <span className="font-semibold text-[#1D4ED8]">{iss.tag}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Optional brand, model, or custom symptom */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label htmlFor="quote-brand" className="sr-only">
                  Marca o sistema
                </label>
                <select
                  id="quote-brand"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full rounded-xl bg-[#F7F8FA] border border-slate-200 px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                >
                  <option value="">
                    {device === 'software' ? 'Sistema (opcional)' : 'Marca (opcional)'}
                  </option>
                  {BRANDS_BY_DEVICE[device].map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="quote-model" className="sr-only">
                  Modelo exacto
                </label>
                <input
                  id="quote-model"
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="Modelo (ej. A54, ThinkPad)"
                  className="w-full rounded-xl bg-[#F7F8FA] border border-slate-200 px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="quote-custom" className="sr-only">
                  Otra falla o síntoma
                </label>
                <input
                  ref={customInputRef}
                  id="quote-custom"
                  type="text"
                  value={customIssue}
                  onChange={(e) => {
                    setCustomIssue(e.target.value);
                    if (e.target.value.trim()) {
                      setIssueLabel('');
                      setValidationError('');
                    }
                  }}
                  placeholder="¿Otra falla o síntoma? Descríbelo aquí..."
                  className="w-full rounded-xl bg-[#F7F8FA] border border-slate-200 px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                />
              </div>
            </div>

            {validationError && (
              <p
                role="alert"
                className="flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs font-semibold text-amber-900"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-amber-700" />
                {validationError}
              </p>
            )}

            {lastWaUrl && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-xs text-emerald-950">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Check className="w-4 h-4 shrink-0 text-emerald-700" />
                  Consulta lista para {BUSINESS.whatsappDisplay}.
                </span>
                <a
                  href={lastWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline text-emerald-800 hover:text-emerald-950"
                >
                  Abrir WhatsApp
                </a>
              </div>
            )}

            <button
              type="submit"
              id="quote-submit-btn"
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white px-5 py-3.5 text-sm font-bold shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {hasSelection
                ? `Cotizar ${DEVICE_LABELS[device]} por WhatsApp`
                : 'Cotizar por WhatsApp'}
            </button>

            <div className="pt-1 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
              <a
                href={guidanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
              >
                <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                ¿No sabes qué falla tiene? Te orientamos
              </a>
              <button
                type="button"
                onClick={onOpenTracker}
                className="inline-flex items-center gap-1 font-bold text-[#0F172A] hover:text-[#1D4ED8] transition-colors"
              >
                <Search className="w-3.5 h-3.5" />
                Rastrear orden
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
