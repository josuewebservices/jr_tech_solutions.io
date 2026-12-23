import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Laptop,
  MessageCircle,
  Smartphone,
  Tablet,
  Terminal
} from 'lucide-react';
import {
  BRANDS_BY_DEVICE,
  BUSINESS,
  DEVICE_LABELS,
  ISSUES_BY_DEVICE,
  waLink,
  type DeviceType
} from '../data/catalog';
import { submitPublicLead } from '../lib/firebase';

interface QuickQuoteWizardProps {
  presetDevice?: DeviceType | null;
  presetNonce?: number;
}

export const QuickQuoteWizard: React.FC<QuickQuoteWizardProps> = ({
  presetDevice,
  presetNonce
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [device, setDevice] = useState<DeviceType>('phone');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [issueLabel, setIssueLabel] = useState('');
  const [customIssue, setCustomIssue] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!presetDevice || !presetNonce) return;
    setDevice(presetDevice);
    setBrand('');
    setIssueLabel('');
    setCustomIssue('');
    setSent(false);
    setStep(2);
  }, [presetDevice, presetNonce]);

  const selectedIssueObj = ISSUES_BY_DEVICE[device].find((i) => i.label === issueLabel);
  const finalIssue = customIssue.trim() || issueLabel || 'Consulta general';

  const handleSelectDevice = (d: DeviceType) => {
    setDevice(d);
    setBrand('');
    setIssueLabel('');
    setStep(2);
  };

  const handleSendWhatsApp = async () => {
    const message = [
      `Hola *${BUSINESS.name}*, quiero cotizar el precio exacto para:`,
      ``,
      `• Categoría: ${DEVICE_LABELS[device]}`,
      `• Marca / Sistema: ${brand || 'Por confirmar'}`,
      model.trim() ? `• Modelo / Detalle: ${model.trim()}` : '',
      `• Solicitud / Falla: ${finalIssue}`,
      clientName.trim() ? `• Mi nombre: ${clientName.trim()}` : '',
      clientPhone.trim() ? `• Mi WhatsApp: ${clientPhone.trim()}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    window.open(waLink(message), '_blank', 'noopener,noreferrer');
    setSent(true);

    await submitPublicLead({
      deviceType: device,
      brand: brand || 'No especificada',
      model: model.trim(),
      issue: finalIssue,
      estimatedRange: selectedIssueObj?.turnaround || 'Por confirmar',
      clientName: clientName.trim(),
      clientPhone: clientPhone.trim()
    });
  };

  const reset = () => {
    setStep(1);
    setBrand('');
    setModel('');
    setIssueLabel('');
    setCustomIssue('');
    setSent(false);
  };

  return (
    <section id="cotizador" className="py-16 bg-zinc-950/60 border-y border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
            Cotizador Express
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
            Pide tu precio exacto en 3 pasos
          </h2>
          <p className="text-sm text-zinc-400">
            Elige tu equipo o servicio de sistemas y te respondemos con el precio real del día por
            WhatsApp.
          </p>
        </div>

        <div className="rounded-3xl bg-[#121215] border border-zinc-800 p-5 sm:p-8 shadow-2xl shadow-black/50">
          {/* Progress indicator */}
          <div className="flex items-center justify-center gap-2 mb-7">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition ${
                    step === n
                      ? 'bg-white text-zinc-950'
                      : step > n
                        ? 'bg-emerald-500 text-zinc-950'
                        : 'bg-zinc-800 text-zinc-500'
                  }`}
                >
                  {n}
                </div>
                {n < 3 && (
                  <div className={`w-10 sm:w-16 h-1 rounded-full ${step > n ? 'bg-emerald-500' : 'bg-zinc-800'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Device */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-center font-bold text-zinc-200 text-sm sm:text-base">
                ¿Qué equipo o servicio necesitas?
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {(
                  [
                    { id: 'phone', title: 'Celular', sub: 'Pantallas, baterías, carga', Icon: Smartphone },
                    { id: 'tablet', title: 'Tablet / iPad', sub: 'Táctil, batería, puertos', Icon: Tablet },
                    { id: 'computer', title: 'Laptop o PC', sub: 'SSD, RAM, térmica, pantalla', Icon: Laptop },
                    { id: 'software', title: 'Sistemas', sub: 'Windows, virus, datos, web', Icon: Terminal }
                  ] as const
                ).map(({ id, title, sub, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectDevice(id)}
                    className="group rounded-2xl bg-zinc-900 hover:bg-zinc-800/90 border border-zinc-800 hover:border-zinc-600 p-5 text-center transition active:scale-[0.98]"
                  >
                    <div className="w-12 h-12 mx-auto rounded-2xl bg-zinc-800 group-hover:bg-emerald-500/15 flex items-center justify-center mb-3 transition">
                      <Icon className="w-6 h-6 text-white group-hover:text-emerald-400 transition" />
                    </div>
                    <p className="font-display font-bold text-white text-base">{title}</p>
                    <p className="text-[11px] text-zinc-400 mt-1">{sub}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Brand & Issue */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-2">
                  {device === 'software' ? 'Sistema / Plataforma' : `Marca de tu ${DEVICE_LABELS[device]}`}
                </p>
                <div className="flex flex-wrap gap-2">
                  {BRANDS_BY_DEVICE[device].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBrand(b)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                        brand === b
                          ? 'bg-white text-zinc-950 border-white'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-600'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-2">
                  ¿Qué necesitas resolver?
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {ISSUES_BY_DEVICE[device].map((iss) => (
                    <button
                      key={iss.id}
                      type="button"
                      onClick={() => {
                        setIssueLabel(iss.label);
                        setCustomIssue('');
                      }}
                      className={`rounded-xl p-3 border text-left transition ${
                        issueLabel === iss.label
                          ? 'bg-emerald-500/10 border-emerald-500/60 text-white'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-600'
                      }`}
                    >
                      <p className="text-xs font-bold">{iss.label}</p>
                      <p className="text-[11px] text-zinc-400 mt-0.5 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-emerald-400" />
                        Tiempo aprox.: {iss.turnaround}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="Modelo exacto (ej: A54, Pavilion 15, Win 11)"
                  className="rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  type="text"
                  value={customIssue}
                  onChange={(e) => {
                    setCustomIssue(e.target.value);
                    if (e.target.value) setIssueLabel('');
                  }}
                  placeholder="O describe otra falla o requerimiento..."
                  className="rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 hover:text-white px-3 py-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Atrás
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-extrabold px-5 py-3 text-sm transition"
                >
                  Continuar <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Summary & WhatsApp */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Resumen de tu consulta
                  </p>
                  <span className="text-xs font-semibold text-zinc-400 inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    {selectedIssueObj ? selectedIssueObj.turnaround : 'Según revisión'}
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5 text-sm">
                  <div>
                    <p className="text-[11px] text-zinc-500 uppercase font-bold">Categoría</p>
                    <p className="text-white font-bold">{DEVICE_LABELS[device]}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-500 uppercase font-bold">Marca / Sistema</p>
                    <p className="text-white font-bold">
                      {brand || 'Por confirmar'} {model.trim()}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-[11px] text-zinc-500 uppercase font-bold">Solicitud / Falla</p>
                    <p className="text-zinc-200 font-semibold">{finalIssue}</p>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Tu nombre (opcional)"
                  className="rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="Tu WhatsApp (opcional)"
                  className="rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {sent && (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-xs text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ¡Listo! Abrimos WhatsApp con tu consulta lista para enviar a {BUSINESS.whatsappDisplay}.
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => (sent ? reset() : setStep(2))}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 hover:text-white px-3 py-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {sent ? 'Hacer otra cotización' : 'Editar datos'}
                </button>
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold px-6 py-3.5 text-sm shadow-xl shadow-emerald-500/20 transition active:scale-[0.98]"
                >
                  <MessageCircle className="w-5 h-5" />
                  Recibir precio exacto por WhatsApp
                </button>
              </div>

              <p className="text-[11px] text-center text-zinc-500">
                Te respondemos con el costo real del día según tu modelo exacto. Todos los equipos se prueban al 100% contigo al entregar.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
