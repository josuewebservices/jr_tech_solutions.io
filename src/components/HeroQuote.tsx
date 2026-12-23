import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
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
  getWorkshopOpenStatus,
  waLink,
  type DeviceType
} from '../data/catalog';
import { submitPublicLead } from '../lib/firebase';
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
  const [sentSuccess, setSentSuccess] = useState(false);

  const customInputRef = useRef<HTMLInputElement>(null);
  const openStatus = useMemo(() => getWorkshopOpenStatus(), []);

  useEffect(() => {
    if (!preset) return;
    setDevice(preset.device);
    setBrand('');
    setCustomIssue('');
    setIssueLabel(preset.issueLabel || '');
    setValidationError('');
    setSentSuccess(false);
  }, [preset]);

  const currentIssues = ISSUES_BY_DEVICE[device];
  const selectedIssueObj = currentIssues.find((item) => item.label === issueLabel);
  const hasSelection = Boolean(issueLabel || customIssue.trim());

  const handleSelectDevice = (next: DeviceType) => {
    setDevice(next);
    setBrand('');
    setIssueLabel('');
    setCustomIssue('');
    setValidationError('');
    setSentSuccess(false);
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedIssue = customIssue.trim() || issueLabel;

    if (!resolvedIssue) {
      setValidationError('Elige una falla de la lista o describe brevemente qué necesita tu equipo.');
      customInputRef.current?.focus();
      return;
    }

    setValidationError('');
    const message = [
      `Hola *${BUSINESS.name}*, quiero cotizar este servicio:`,
      ``,
      `• Equipo: ${DEVICE_LABELS[device]}`,
      brand ? `• Marca / Sistema: ${brand}` : '',
      model.trim() ? `• Modelo exacto: ${model.trim()}` : '',
      `• Trabajo / Falla: ${resolvedIssue}`,
      selectedIssueObj ? `• Referencia web: ${selectedIssueObj.priceHint} (${selectedIssueObj.turnaround})` : ''
    ]
      .filter(Boolean)
      .join('\n');

    window.open(waLink(message), '_blank', 'noopener,noreferrer');
    setSentSuccess(true);

    await submitPublicLead({
      deviceType: device,
      brand: brand || 'No especificada',
      model: model.trim(),
      issue: resolvedIssue,
      estimatedRange: selectedIssueObj?.priceHint || 'Por confirmar'
    });
  };

  return (
    <section id="inicio" className="surface-grain pt-6 pb-12 sm:pt-9 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-7 lg:gap-9 items-start">
        {/* Left column: Value proposition + real editorial visual */}
        <div className="lg:col-span-6 min-w-0 space-y-5">
          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C85A28]">
              El Alto, La Paz · Hardware y Sistemas
            </p>
            <h1 className="font-display text-3xl sm:text-[2.75rem] font-bold text-[#121417] leading-[1.06]">
              Reparamos tu celular o laptop con precio claro y prueba en vivo.
            </h1>
            <p className="text-[#525866] text-base leading-relaxed max-w-xl">
              Diagnóstico directo, mantenimiento desde <span className="font-semibold text-[#121417]">Bs 40</span> y
              verificación completa contigo antes de retirar tu equipo.
            </p>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm">
            <img
              src={workbenchImg}
              alt="Banco de trabajo técnico de Jr Tech Solutions con laptop, smartphone, SSD NVMe y herramientas de precisión"
              width={1400}
              height={788}
              className="w-full h-48 sm:h-56 object-cover"
              loading="eager"
            />
            <figcaption className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#525866] border-t border-stone-100">
              <span className="inline-flex items-center gap-2 font-semibold text-[#121417]">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    openStatus.isOpen ? 'bg-[#16A34A]' : 'bg-stone-400'
                  }`}
                />
                {openStatus.headline}
              </span>
              <a
                href="#horarios"
                className="font-semibold text-[#C85A28] hover:text-[#AE4B1E] transition-colors"
              >
                Ver horarios
              </a>
            </figcaption>
          </figure>

          <dl className="grid grid-cols-3 gap-3 border-t border-stone-200/80">
            <div className="pt-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#525866]">Tarifa base</dt>
              <dd className="font-display font-bold text-base sm:text-lg text-[#121417] mt-0.5">Desde Bs 40</dd>
            </div>
            <div className="pt-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#525866]">Entrega</dt>
              <dd className="font-display font-bold text-base sm:text-lg text-[#121417] mt-0.5">1 a 4 horas</dd>
            </div>
            <div className="pt-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#525866]">Al retirar</dt>
              <dd className="font-display font-bold text-base sm:text-lg text-[#121417] mt-0.5">Prueba 100%</dd>
            </div>
          </dl>
        </div>

        {/* Right column: Single integrated interactive quote builder */}
        <div id="cotizador" className="lg:col-span-6 min-w-0 scroll-mt-24">
          <form
            onSubmit={handleQuoteSubmit}
            noValidate
            className="rounded-3xl bg-white border border-stone-200/90 shadow-[0_12px_36px_-16px_rgba(18,20,23,0.12)] p-5 space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display font-bold text-xl text-[#121417]">
                  Cotiza en 30 segundos
                </h2>
                <p className="text-xs sm:text-sm text-[#525866] mt-0.5">
                  Arma tu consulta y te respondemos el precio exacto por WhatsApp.
                </p>
              </div>
              <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#F6F5F1] text-[#525866] shrink-0">
                Sin compromiso
              </span>
            </div>

            {/* Step 1: Device selector (always visible, 2x2 on mobile, 4x1 on desktop) */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#525866]">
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
                          ? 'bg-[#141619] text-white border-[#141619]'
                          : 'bg-[#F6F5F1] text-[#121417] border-stone-200 hover:bg-stone-200/70'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Issue selector with calibrated pricing & turnaround */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#525866]">
                2. ¿Qué necesitas hacerle?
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
                        setSentSuccess(false);
                      }}
                      className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                        active
                          ? 'bg-[#FFF7F3] border-[#C85A28] text-[#121417]'
                          : 'bg-white border-stone-200 hover:border-stone-400 text-[#121417]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold leading-snug">{iss.label}</span>
                        {active && <Check className="w-4 h-4 text-[#C85A28] shrink-0 mt-0.5" />}
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="text-[#525866] inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {iss.turnaround}
                        </span>
                        <span className="font-semibold text-[#C85A28]">{iss.priceHint}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Brand + Model / custom issue */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label htmlFor="quote-brand" className="sr-only">
                  Marca o sistema
                </label>
                <select
                  id="quote-brand"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full rounded-xl bg-[#F6F5F1] border border-stone-200 px-3 py-2 text-sm text-[#121417] focus:outline-none focus:ring-2 focus:ring-[#141619]"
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
                  className="w-full rounded-xl bg-[#F6F5F1] border border-stone-200 px-3 py-2 text-sm text-[#121417] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#141619]"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="quote-custom" className="sr-only">
                  Otra falla o detalle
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
                  placeholder="¿Otra falla o pedido especial? Escríbelo aquí..."
                  className="w-full rounded-xl bg-[#F6F5F1] border border-stone-200 px-3.5 py-2.5 text-sm text-[#121417] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#141619]"
                />
              </div>
            </div>

            {validationError && (
              <p
                role="alert"
                className="flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs font-semibold text-amber-900"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-amber-700" />
                {validationError}
              </p>
            )}

            {sentSuccess && (
              <p className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
                <Check className="w-4 h-4 shrink-0 text-emerald-700" />
                Abrimos WhatsApp con tu consulta lista para enviar a {BUSINESS.whatsappDisplay}.
              </p>
            )}

            <button
              type="submit"
              id="quote-submit-btn"
              className={`w-full inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition-colors ${
                hasSelection
                  ? 'bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm'
                  : 'bg-[#141619] hover:bg-[#262A30] text-white'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              {hasSelection ? 'Pedir precio exacto por WhatsApp' : 'Elegir falla y cotizar por WhatsApp'}
            </button>

            <div className="pt-1 border-t border-stone-100 flex items-center justify-between gap-2 text-xs text-[#525866]">
              <span>¿Ya dejaste tu equipo en taller?</span>
              <button
                type="button"
                onClick={onOpenTracker}
                className="inline-flex items-center gap-1 font-bold text-[#121417] hover:text-[#C85A28] transition-colors"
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
