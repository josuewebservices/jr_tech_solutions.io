import React, { useMemo } from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import {
  BUSINESS,
  WEEKLY_SCHEDULE,
  getWorkshopOpenStatus,
  waLink
} from '../data/catalog';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Precio real antes de empezar',
    desc: 'Te confirmamos el costo exacto por WhatsApp según tu modelo. Nunca tocamos ni cobramos nada sin tu aprobación.'
  },
  {
    num: '02',
    title: 'Ticket con seguimiento QR',
    desc: 'Registramos tu equipo con un código único para que sepas en qué etapa está y el saldo exacto.'
  },
  {
    num: '03',
    title: 'Prueba completa en persona al retirar',
    desc: 'Revisamos contigo pantalla, táctil, carga, cámaras, audio o rendimiento para que te lo lleves verificado al 100%.'
  }
];

export const WorkshopInfo: React.FC = () => {
  const openStatus = useMemo(() => getWorkshopOpenStatus(), []);

  return (
    <section id="horarios" className="dark-grain text-[#F6F5F1] py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Honest work method */}
        <div className="lg:col-span-6 min-w-0 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E07A4B]">
              Cómo trabajamos
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
              Sin sorpresas ni letras chicas.
            </h2>
          </div>

          <ol className="divide-y divide-white/10 border-y border-white/10">
            {PROCESS_STEPS.map((step) => (
              <li key={step.num} className="py-4 flex items-start gap-4">
                <span className="font-mono text-sm font-bold text-[#E07A4B] pt-0.5 shrink-0">
                  {step.num}
                </span>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-base text-white">{step.title}</h3>
                  <p className="text-sm text-stone-400 leading-relaxed">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="text-xs text-stone-400 leading-relaxed">
            <strong className="text-stone-200">Sobre repuestos de importadora:</strong> al instalarlos se
            retiran los sellos de fábrica, por lo que la verificación de funcionamiento se realiza completa
            contigo en el momento de la entrega.
          </p>
        </div>

        {/* Right: Real weekly schedule + El Alto location */}
        <div className="lg:col-span-6 min-w-0">
          <div className="rounded-3xl bg-[#1C2026] border border-white/10 p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
                  Horario de atención (Hora Bolivia)
                </p>
                <p className="font-display font-bold text-lg text-white mt-0.5 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E07A4B] shrink-0" />
                  {BUSINESS.locationFull}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${
                  openStatus.isOpen
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-white/10 text-stone-300'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    openStatus.isOpen ? 'bg-emerald-400' : 'bg-stone-400'
                  }`}
                />
                {openStatus.isOpen ? 'Abierto ahora' : 'Cerrado ahora'}
              </span>
            </div>

            <dl className="divide-y divide-white/5 text-sm">
              {WEEKLY_SCHEDULE.map((day) => {
                const isToday = day.dayIndex === openStatus.todayIndex;
                const isClosed = day.openMinutes === null;
                return (
                  <div
                    key={day.dayName}
                    className={`py-2.5 px-2.5 -mx-2.5 rounded-lg flex items-center justify-between gap-4 ${
                      isToday ? 'bg-white/[0.06]' : ''
                    }`}
                  >
                    <dt className="flex items-center gap-2 font-medium">
                      <span className={isToday ? 'text-white font-bold' : 'text-stone-300'}>
                        {day.dayName}
                      </span>
                      {isToday && (
                        <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#E07A4B]/20 text-[#F29C74] font-bold">
                          Hoy
                        </span>
                      )}
                    </dt>
                    <dd
                      className={`font-mono text-xs sm:text-sm ${
                        isClosed
                          ? 'text-stone-500'
                          : isToday
                            ? 'text-white font-bold'
                            : 'text-stone-300'
                      }`}
                    >
                      {day.label}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10">
              <p className="text-xs text-stone-400">
                Coordina tu entrega rápida en El Alto directamente por WhatsApp.
              </p>
              <a
                href={waLink(
                  'Hola Jr Tech Solutions, quiero coordinar la entrega de mi equipo en El Alto.'
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold px-4 py-2.5 text-xs transition-colors shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                {BUSINESS.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
