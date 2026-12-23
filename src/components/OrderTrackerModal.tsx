import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Laptop,
  Loader2,
  MessageCircle,
  Search,
  Smartphone,
  Tablet,
  Terminal,
  X
} from 'lucide-react';
import { BUSINESS, waLink, type DeviceType } from '../data/catalog';
import {
  fetchPublicTicket,
  isFirebaseConfigured,
  type PublicTicket
} from '../lib/firebase';

interface OrderTrackerModalProps {
  isOpen: boolean;
  initialCode?: string;
  onClose: () => void;
}

const STATUS_STEPS: Array<{ key: PublicTicket['status']; label: string }> = [
  { key: 'received', label: 'Recibido' },
  { key: 'diagnosing', label: 'Diagnóstico' },
  { key: 'waiting_approval', label: 'Aprobación' },
  { key: 'in_repair', label: 'En taller' },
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

const DeviceIcon: React.FC<{ type: DeviceType }> = ({ type }) => {
  if (type === 'phone') return <Smartphone className="w-4 h-4 text-[#525866]" />;
  if (type === 'tablet') return <Tablet className="w-4 h-4 text-[#525866]" />;
  if (type === 'computer') return <Laptop className="w-4 h-4 text-[#525866]" />;
  return <Terminal className="w-4 h-4 text-[#525866]" />;
};

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  isOpen,
  initialCode = '',
  onClose
}) => {
  const [code, setCode] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [ticket, setTicket] = useState<PublicTicket | null>(null);
  const [lookupState, setLookupState] = useState<'idle' | 'found' | 'not_found' | 'whatsapp_fallback'>('idle');
  const inputRef = useRef<HTMLInputElement>(null);

  const runSearch = async (targetCode: string) => {
    const clean = targetCode.trim().toUpperCase();
    if (!clean) return;

    if (!isFirebaseConfigured) {
      window.open(
        waLink(`Hola ${BUSINESS.name}, quiero consultar el estado de mi orden *${clean}*.`),
        '_blank',
        'noopener,noreferrer'
      );
      setLookupState('whatsapp_fallback');
      return;
    }

    setLoading(true);
    setTicket(null);
    try {
      const res = await fetchPublicTicket(clean);
      if (res.status === 'found') {
        setTicket(res.ticket);
        setLookupState('found');
      } else {
        setLookupState(res.status);
      }
    } catch {
      setLookupState('whatsapp_fallback');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    if (initialCode) {
      const clean = initialCode.trim().toUpperCase();
      setCode(clean);
      if (isFirebaseConfigured) {
        void runSearch(clean);
      } else {
        setLookupState('whatsapp_fallback');
      }
    } else {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen, initialCode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runSearch(code);
  };

  const stepIdx = ticket ? getStepIndex(ticket.status) : -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#121417]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tracker-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-white border border-stone-200 shadow-2xl p-5 sm:p-7 space-y-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#C85A28]">
              Seguimiento de taller
            </p>
            <h2 id="tracker-modal-title" className="font-display text-xl sm:text-2xl font-bold text-[#121417] mt-0.5">
              Rastrea tu orden
            </h2>
            <p className="text-xs sm:text-sm text-[#525866] mt-1">
              {isFirebaseConfigured
                ? 'Ingresa el código de tu ticket (ej. JRT-1001) para ver el estado en línea.'
                : 'Ingresa el código de tu ticket (ej. JRT-1001) y te pasamos el avance directo por WhatsApp.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar rastreador"
            className="p-2 rounded-xl text-[#525866] hover:bg-stone-100 hover:text-[#121417] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            <input
              ref={inputRef}
              id="tracker-code-input"
              type="text"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.toUpperCase());
                if (lookupState !== 'idle') setLookupState('idle');
              }}
              placeholder="Ej. JRT-1001"
              className="w-full rounded-xl bg-[#F6F5F1] border border-stone-200 pl-10 pr-3.5 py-3 text-sm font-mono font-bold text-[#121417] uppercase placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#141619]"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#141619] hover:bg-[#262A30] text-white font-bold px-5 py-3 text-sm transition-colors disabled:opacity-40"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isFirebaseConfigured ? (
              'Consultar'
            ) : (
              'Ver por WhatsApp'
            )}
          </button>
        </form>

        {lookupState === 'not_found' && (
          <div className="rounded-2xl bg-[#F6F5F1] border border-stone-200 p-4 space-y-2.5 text-center">
            <p className="text-sm font-bold text-[#121417]">
              No encontramos la orden <span className="font-mono">{code}</span> en línea.
            </p>
            <p className="text-xs text-[#525866]">
              Verifica el código o consúltanos directo y te respondemos el estado al instante.
            </p>
            <a
              href={waLink(`Hola ${BUSINESS.name}, quiero consultar el estado de mi orden *${code}*.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold px-4 py-2.5 text-xs transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Consultar {code} por WhatsApp
            </a>
          </div>
        )}

        {lookupState === 'whatsapp_fallback' && code.trim() && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2.5 text-center">
            <p className="text-sm font-bold text-emerald-950">
              Consulta rápida lista para la orden <span className="font-mono">{code}</span>
            </p>
            <p className="text-xs text-emerald-900/80">
              Si no se abrió WhatsApp automáticamente, toca el botón para pedir tu estado actual.
            </p>
            <a
              href={waLink(`Hola ${BUSINESS.name}, quiero consultar el estado de mi orden *${code}*.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold px-4 py-2.5 text-xs transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Abrir WhatsApp con {code}
            </a>
          </div>
        )}

        {lookupState === 'found' && ticket && (
          <div className="rounded-2xl bg-[#F6F5F1] border border-stone-200 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-stone-200 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <DeviceIcon type={ticket.deviceType} />
                  <span className="font-mono font-bold text-[#121417] text-base">{ticket.code}</span>
                </div>
                <p className="font-display font-bold text-[#121417] text-sm mt-0.5">
                  {ticket.brand} {ticket.model}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  ticket.status === 'ready' || ticket.status === 'delivered'
                    ? 'bg-emerald-100 text-emerald-900'
                    : ticket.status === 'cancelled'
                      ? 'bg-rose-100 text-rose-900'
                      : 'bg-white border border-stone-200 text-[#121417]'
                }`}
              >
                {STATUS_LABELS[ticket.status]}
              </span>
            </div>

            {/* 3x2 grid on mobile so labels NEVER truncate; 6x1 on desktop */}
            {stepIdx >= 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {STATUS_STEPS.map((st, idx) => {
                  const done = idx <= stepIdx;
                  return (
                    <div key={st.key} className="space-y-1">
                      <div
                        className={`h-1.5 rounded-full ${
                          done ? 'bg-[#C85A28]' : 'bg-stone-300'
                        }`}
                      />
                      <span
                        className={`block text-[11px] font-semibold ${
                          done ? 'text-[#121417]' : 'text-[#525866]'
                        }`}
                      >
                        {st.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3 text-xs bg-white border border-stone-200 rounded-xl p-3.5">
              <div>
                <p className="font-mono uppercase text-[10px] text-[#525866]">Solicitud</p>
                <p className="text-[#121417] font-medium mt-0.5">{ticket.reportedIssue}</p>
              </div>
              {ticket.diagnosis && (
                <div>
                  <p className="font-mono uppercase text-[10px] text-[#525866]">Diagnóstico</p>
                  <p className="text-[#121417] font-medium mt-0.5">{ticket.diagnosis}</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono">
              <div className="rounded-xl bg-white border border-stone-200 p-2.5">
                <p className="text-[10px] text-[#525866] uppercase">Total</p>
                <p className="font-bold text-sm text-[#121417]">
                  {ticket.currency} {ticket.estimatedTotal}
                </p>
              </div>
              <div className="rounded-xl bg-white border border-stone-200 p-2.5">
                <p className="text-[10px] text-[#525866] uppercase">Pagado</p>
                <p className="font-bold text-sm text-emerald-700">
                  {ticket.currency} {ticket.depositPaid}
                </p>
              </div>
              <div className="rounded-xl bg-white border border-stone-200 p-2.5">
                <p className="text-[10px] text-[#525866] uppercase">Saldo</p>
                <p className="font-bold text-sm text-[#121417]">
                  {ticket.currency} {ticket.balance}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#525866]">
                <CheckCircle2 className="w-4 h-4 text-[#C85A28]" />
                Prueba presencial al retirar
              </span>
              <a
                href={waLink(
                  `Hola ${BUSINESS.name}, tengo una consulta sobre mi orden *${ticket.code}* (${ticket.brand} ${ticket.model}).`
                )}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold px-4 py-2.5 text-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Consultar esta orden
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
