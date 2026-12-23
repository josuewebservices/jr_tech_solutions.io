import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Laptop,
  Loader2,
  MessageCircle,
  Search,
  Smartphone,
  Tablet,
  Terminal
} from 'lucide-react';
import { BUSINESS, waLink, type DeviceType } from '../data/catalog';
import { fetchPublicTicket, isFirebaseConfigured, type PublicTicket } from '../lib/firebase';

const STATUS_STEPS: Array<{ key: PublicTicket['status']; label: string }> = [
  { key: 'received', label: 'Recibido' },
  { key: 'diagnosing', label: 'Diagnóstico' },
  { key: 'waiting_approval', label: 'Aprobación' },
  { key: 'in_repair', label: 'En proceso' },
  { key: 'ready', label: 'Listo' },
  { key: 'delivered', label: 'Entregado' }
];

const STATUS_LABELS: Record<PublicTicket['status'], string> = {
  received: 'Equipo recibido en taller',
  diagnosing: 'En diagnóstico técnico',
  waiting_approval: 'Esperando tu aprobación',
  waiting_parts: 'Esperando llegada de repuesto',
  in_repair: 'En reparación / configuración',
  ready: '¡Listo para retirar y probar!',
  delivered: 'Entregado y probado a conformidad',
  cancelled: 'Orden cancelada'
};

function getStepIndex(status: PublicTicket['status']): number {
  if (status === 'waiting_parts') return 2;
  if (status === 'cancelled') return -1;
  return STATUS_STEPS.findIndex((s) => s.key === status);
}

const DeviceBadgeIcon: React.FC<{ type: DeviceType }> = ({ type }) =>
  type === 'phone' ? (
    <Smartphone className="w-4 h-4 text-amber-400" />
  ) : type === 'tablet' ? (
    <Tablet className="w-4 h-4 text-orange-400" />
  ) : type === 'computer' ? (
    <Laptop className="w-4 h-4 text-amber-300" />
  ) : (
    <Terminal className="w-4 h-4 text-emerald-400" />
  );

export const OrderTracker: React.FC = () => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [ticket, setTicket] = useState<PublicTicket | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [isDemoFallback, setIsDemoFallback] = useState(false);

  const runSearch = async (targetCode: string) => {
    const clean = targetCode.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    setNotFound(false);
    try {
      const res = await fetchPublicTicket(clean);
      setTicket(res.ticket);
      setIsDemoFallback(res.isDemoFallback);
      setNotFound(!res.ticket);
    } catch {
      setNotFound(true);
      setTicket(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const track = params.get('track');
    if (track) {
      setCode(track.toUpperCase());
      runSearch(track);
      window.setTimeout(() => {
        document.getElementById('rastrear')?.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(code);
  };

  const stepIdx = ticket ? getStepIndex(ticket.status) : -1;

  return (
    <section id="rastrear" className="py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
            Transparencia Total
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
            Rastrea tu equipo en línea
          </h2>
          <p className="text-sm text-zinc-400">
            Ingresa el código de tu ticket o escanea el QR que te entregamos al recibirlo.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 mb-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-zinc-500 absolute left-4 top-3.5" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Ej: JRT-1001"
              className="w-full rounded-2xl bg-[#111114] border border-zinc-700 pl-12 pr-4 py-3.5 text-sm font-mono font-bold text-white uppercase placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold px-6 py-3.5 text-sm transition disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Consultar'}
          </button>
        </form>

        {!isFirebaseConfigured && (
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-400 mb-6">
            <span>Prueba con códigos demo:</span>
            {['JRT-1001', 'JRT-1002', 'JRT-1003', 'JRT-1004'].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setCode(sample);
                  runSearch(sample);
                }}
                className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 font-mono font-bold text-amber-300 transition"
              >
                {sample}
              </button>
            ))}
          </div>
        )}

        {notFound && (
          <div className="rounded-2xl bg-rose-500/10 border border-rose-500/30 p-5 text-center space-y-2">
            <p className="font-bold text-rose-300 text-sm">
              No encontramos una orden con el código <span className="font-mono">{code}</span>.
            </p>
            <p className="text-xs text-zinc-400">
              Verifica que esté bien escrito o consúltanos directamente por WhatsApp.
            </p>
          </div>
        )}

        {ticket && (
          <div className="rounded-3xl bg-[#111114] border border-zinc-800 p-5 sm:p-7 shadow-2xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <DeviceBadgeIcon type={ticket.deviceType} />
                  <span className="font-mono font-extrabold text-amber-400 text-lg">
                    {ticket.code}
                  </span>
                  {isDemoFallback && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[10px] font-bold">
                      Demo
                    </span>
                  )}
                </div>
                <p className="font-display font-bold text-white text-base mt-0.5">
                  {ticket.brand} {ticket.model}
                </p>
              </div>
              <span
                className={`self-start px-3.5 py-1.5 rounded-full text-xs font-extrabold border ${
                  ticket.status === 'ready' || ticket.status === 'delivered'
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : ticket.status === 'cancelled'
                      ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                      : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                }`}
              >
                {STATUS_LABELS[ticket.status]}
              </span>
            </div>

            {stepIdx >= 0 && (
              <div className="grid grid-cols-6 gap-1.5">
                {STATUS_STEPS.map((st, idx) => {
                  const done = idx <= stepIdx;
                  return (
                    <div key={st.key} className="text-center space-y-1.5">
                      <div
                        className={`h-2 rounded-full transition ${
                          done ? 'bg-gradient-to-r from-amber-400 to-emerald-400' : 'bg-zinc-800'
                        }`}
                      />
                      <span
                        className={`block text-[9px] sm:text-[10px] font-bold truncate ${
                          done ? 'text-white' : 'text-zinc-500'
                        }`}
                      >
                        {st.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3 text-sm bg-zinc-900/80 border border-zinc-800/80 rounded-2xl p-4">
              <div>
                <p className="text-[11px] font-bold text-zinc-400 uppercase">Falla / Solicitud</p>
                <p className="text-zinc-200 mt-0.5">{ticket.reportedIssue}</p>
              </div>
              {ticket.diagnosis && (
                <div>
                  <p className="text-[11px] font-bold text-zinc-400 uppercase">Detalle técnico</p>
                  <p className="text-zinc-200 mt-0.5">{ticket.diagnosis}</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-zinc-900 border border-zinc-800/80 p-3">
                <p className="text-[10px] font-bold text-zinc-400 uppercase">Total</p>
                <p className="font-mono font-extrabold text-white text-base">
                  {ticket.currency} {ticket.estimatedTotal}
                </p>
              </div>
              <div className="rounded-xl bg-zinc-900 border border-zinc-800/80 p-3">
                <p className="text-[10px] font-bold text-zinc-400 uppercase">Pagado</p>
                <p className="font-mono font-extrabold text-emerald-400 text-base">
                  {ticket.currency} {ticket.depositPaid}
                </p>
              </div>
              <div className="rounded-xl bg-zinc-900 border border-zinc-800/80 p-3">
                <p className="text-[10px] font-bold text-zinc-400 uppercase">Saldo</p>
                <p className="font-mono font-extrabold text-amber-300 text-base">
                  {ticket.currency} {ticket.balance}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  Prueba presencial al retirar
                </span>
                {ticket.estimatedDelivery && (
                  <span className="text-zinc-300 font-semibold">
                    · Est.: {ticket.estimatedDelivery}
                  </span>
                )}
              </div>
              <a
                href={waLink(
                  `Hola ${BUSINESS.name}, tengo una consulta sobre mi orden *${ticket.code}* (${ticket.brand} ${ticket.model}).`
                )}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold px-4 py-2.5 text-xs transition"
              >
                <MessageCircle className="w-4 h-4" />
                Consultar esta orden
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
