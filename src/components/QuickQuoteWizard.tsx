import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Laptop,
  MessageCircle,
  Smartphone,
  Tablet
} from 'lucide-react';
import {
  BRANDS_BY_DEVICE,
  BUSINESS,
  ISSUES_BY_DEVICE,
  waLink,
  type DeviceType
} from '../data/catalog';
import { submitPublicLead } from '../lib/firebase';

const DEVICE_LABELS: Record<DeviceType, string> = {
  phone: 'Celular',
  tablet: 'Tablet',
  computer: 'Laptop / PC'
};

export const QuickQuoteWizard: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [device, setDevice] = useState<DeviceType>('phone');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [issueLabel, setIssueLabel] = useState('');
  const [customIssue, setCustomIssue] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [sent, setSent] = useState(false);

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
      `Hola *${BUSINESS.name}*, quiero cotizar una reparación:`,
      ``,
      `• Equipo: ${DEVICE_LABELS[device]}`,
      `• Marca: ${brand || 'Por confirmar'}`,
      model.trim() ? `• Modelo: ${model.trim()}` : '',
      `• Falla: ${finalIssue}`,
      selectedIssueObj ? `• Ref. web vista: ${selectedIssueObj.priceRange}` : '',
      clientName.trim() ? `• Mi nombre: ${clientName.trim()}` : '',
      clientPhone.trim() ? `• Mi WhatsApp: ${clientPhone.trim()}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    // Abrir WhatsApp inmediatamente para no ser bloqueado por popup blockers
    window.open(waLink(message), '_blank', 'noopener,noreferrer');
    setSent(true);

    // Guardar lead silenciosamente en Firestore si está configurado
    await submitPublicLead({
      deviceType: device,
      brand: brand || 'No especificada',
      model: model.trim(),
      issue: finalIssue,
      estimatedRange: selectedIssueObj?.priceRange || 'Diagnóstico previo',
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
    <section id="cotizador" className="py-16 bg-slate-900/50 border-y border-slate-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-400">
            Cotizador Express
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Obtén un precio estimado en 3 pasos
          </h2>
          <p className="text-sm text-slate-400">
            Elige tu equipo, cuéntanos la falla y te respondemos directo por WhatsApp.
          </p>
        </div>

        <div className="rounded-3xl bg-[#0F172A] border border-slate-800 p-5 sm:p-8 shadow-2xl">
          {/* Progress indicator */}
          <div className="flex items-center justify-center gap-2 mb-7">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition ${
                    step >= n ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {n}
                </div>
                {n < 3 && (
                  <div className={`w-10 sm:w-16 h-1 rounded-full ${step > n ? 'bg-sky-500' : 'bg-slate-800'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Device */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-center font-bold text-slate-200 text-sm sm:text-base">
                ¿Qué equipo necesitas reparar?
              </p>
              <div className="grid sm:grid-cols-3 gap-3">
                {(
                  [
                    { id: 'phone', title: 'Celular', sub: 'Pantallas, baterías, carga', Icon: Smartphone },
                    { id: 'tablet', title: 'Tablet / iPad', sub: 'Táctil, batería, puertos', Icon: Tablet },
                    { id: 'computer', title: 'Laptop o PC', sub: 'SSD, RAM, limpieza, Windows', Icon: Laptop }
                  ] as const
                ).map(({ id, title, sub, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectDevice(id)}
                    className="group rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-sky-400 p-6 text-center transition active:scale-[0.98]"
                  >
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-500/10 group-hover:bg-sky-500/20 flex items-center justify-center mb-3 transition">
                      <Icon className="w-7 h-7 text-sky-400" />
                    </div>
                    <p className="font-extrabold text-white text-base">{title}</p>
                    <p className="text-xs text-slate-400 mt-1">{sub}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Brand & Issue */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-extrabold uppercase text-sky-400 mb-2">
                  Marca de tu {DEVICE_LABELS[device]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {BRANDS_BY_DEVICE[device].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBrand(b)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                        brand === b
                          ? 'bg-sky-500 text-slate-950 border-sky-500'
                          : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase text-sky-400 mb-2">
                  ¿Cuál es el problema?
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
                          ? 'bg-sky-500/15 border-sky-400 text-white'
                          : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <p className="text-xs font-bold">{iss.label}</p>
                      <p className="text-[11px] text-emerald-400 font-semibold mt-0.5">
                        {iss.priceRange} · {iss.turnaround}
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
                  placeholder="Modelo exacto (opcional, ej: A54, iPhone 13)"
                  className="rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <input
                  type="text"
                  value={customIssue}
                  onChange={(e) => {
                    setCustomIssue(e.target.value);
                    if (e.target.value) setIssueLabel('');
                  }}
                  placeholder="O escribe otra falla aquí..."
                  className="rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white px-3 py-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Atrás
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold px-5 py-3 text-sm transition"
                >
                  Ver estimación <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Estimate & WhatsApp */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-gradient-to-br from-emerald-500/15 to-sky-500/15 border border-emerald-500/30 p-5 text-center space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Estimación referencial
                </p>
                <p className="text-3xl sm:text-4xl font-black text-white">
                  {selectedIssueObj ? selectedIssueObj.priceRange : 'Diagnóstico gratis'}
                </p>
                <p className="text-xs text-slate-300 inline-flex items-center gap-1.5 justify-center">
                  <Clock className="w-3.5 h-3.5 text-sky-400" />
                  Tiempo estimado: {selectedIssueObj ? selectedIssueObj.turnaround : 'Según revisión técnica'}
                </p>
                <p className="text-xs text-slate-400 pt-1">
                  {DEVICE_LABELS[device]} {brand} {model} · {finalIssue}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Tu nombre (opcional)"
                  className="rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="Tu WhatsApp (opcional)"
                  className="rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {sent && (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-xs text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ¡Listo! Abrimos WhatsApp con tu cotización lista para enviar a {BUSINESS.whatsappDisplay}.
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => (sent ? reset() : setStep(2))}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white px-3 py-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {sent ? 'Hacer otra cotización' : 'Editar datos'}
                </button>
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-3.5 text-sm shadow-xl shadow-emerald-500/25 transition active:scale-[0.98]"
                >
                  <MessageCircle className="w-5 h-5" />
                  Enviar Cotización por WhatsApp
                </button>
              </div>

              <p className="text-[11px] text-center text-slate-500">
                * El precio final se confirma al verificar el modelo exacto y estado del equipo.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
