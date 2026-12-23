import React from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS, WEEKLY_SCHEDULE, waLink } from '../data/catalog';
import { useWorkshopStatus } from '../hooks/useWorkshopStatus';

const VALUE_PILLARS = [
  {
    num: '01',
    title: 'Explicación clara y orientación real',
    desc: 'Te mostramos qué tiene tu equipo en lenguaje sencillo y te orientamos sobre la mejor opción antes de gastar, sin tecnicismos confusos.'
  },
  {
    num: '02',
    title: 'Repuestos seleccionados de alta calidad',
    desc: 'Trabajamos con componentes confiables y probados para devolverle rendimiento real y una segunda oportunidad a tu celular o laptop.'
  },
  {
    num: '03',
    title: 'Seguimiento QR y prueba contigo al retirar',
    desc: 'Sigues tu avance con código de orden y, al entregar, verificamos cada función contigo en vivo hasta que quedes 100% conforme.'
  }
];

export const WorkshopInfo: React.FC = () => {
  const openStatus = useWorkshopStatus();

  return (
    <section id="horarios" className="dark-grain text-slate-100 py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Core differentiators (quality parts + honest guidance + live test) */}
        <div className="lg:col-span-6 min-w-0 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#60A5FA]">
              Por qué nos recomiendan
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
              Cuidamos tu equipo y te explicamos cada paso.
            </h2>
          </div>

          <ol className="divide-y divide-white/10 border-y border-white/10">
            {VALUE_PILLARS.map((step) => (
              <li key={step.num} className="py-4 flex items-start gap-4">
                <span className="font-mono text-sm font-bold text-[#60A5FA] pt-0.5 shrink-0">
                  {step.num}
                </span>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-base text-white">{step.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="text-xs text-slate-400 leading-relaxed">
            Además de reparar, te damos recomendaciones prácticas para cuidar tu batería, pantalla y
            almacenamiento para que tu equipo te dure mucho más.
          </p>
        </div>

        {/* Right: Real weekly schedule + El Alto location */}
        <div className="lg:col-span-6 min-w-0">
          <div className="rounded-3xl bg-[#172136] border border-white/10 p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Horario de atención (Hora Bolivia)
                </p>
                <p className="font-display font-bold text-lg text-white mt-0.5 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  {BUSINESS.locationFull}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${
                  openStatus.isOpen
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-white/10 text-slate-300'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    openStatus.isOpen ? 'bg-emerald-400' : 'bg-slate-400'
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
                      isToday ? 'bg-white/[0.07]' : ''
                    }`}
                  >
                    <dt className="flex items-center gap-2 font-medium">
                      <span className={isToday ? 'text-white font-bold' : 'text-slate-300'}>
                        {day.dayName}
                      </span>
                      {isToday && (
                        <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#3B82F6]/25 text-[#93C5FD] font-bold">
                          Hoy
                        </span>
                      )}
                    </dt>
                    <dd
                      className={`font-mono text-xs sm:text-sm ${
                        isClosed
                          ? 'text-slate-500'
                          : isToday
                            ? 'text-white font-bold'
                            : 'text-slate-300'
                      }`}
                    >
                      {day.label}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10">
              <p className="text-xs text-slate-300">
                Escríbenos para coordinar recepción o pedir orientación sobre tu equipo.
              </p>
              <a
                href={waLink(
                  'Hola Jr Tech Solutions, quiero consultar horarios o coordinar la revisión de mi equipo en El Alto.'
                )}
                target="_blank"
                rel="noopener noreferrer"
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
