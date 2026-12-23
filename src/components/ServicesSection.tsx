import React, { useState } from 'react';
import { Clock, Laptop, MessageCircle, Smartphone, Tablet } from 'lucide-react';
import { BUSINESS, SERVICES_TABBED, waLink, type DeviceType } from '../data/catalog';

const TABS: Array<{ id: DeviceType; label: string; Icon: React.FC<{ className?: string }> }> = [
  { id: 'phone', label: 'Celulares', Icon: Smartphone },
  { id: 'tablet', label: 'Tablets', Icon: Tablet },
  { id: 'computer', label: 'Computadoras', Icon: Laptop }
];

export const ServicesSection: React.FC = () => {
  const [tab, setTab] = useState<DeviceType>('phone');

  return (
    <section id="servicios" className="py-16 bg-slate-900/40 border-y border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-400">
            Lo que hacemos mejor
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white">Servicios Especializados</h2>
          <p className="text-sm text-slate-400">
            Soluciones profesionales con repuestos confiables y precios claros.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-2xl bg-slate-900 border border-slate-800 p-1 gap-1">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                  tab === id
                    ? 'bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES_TABBED[tab].map((srv) => (
            <div
              key={srv.title}
              className="rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-sky-500/50 p-5 flex flex-col justify-between gap-4 transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="inline-flex items-center gap-1 text-sky-400">
                    <Clock className="w-3.5 h-3.5" /> {srv.time}
                  </span>
                  <span className="text-emerald-400">{srv.priceHint}</span>
                </div>
                <h3 className="font-extrabold text-white text-base leading-snug">{srv.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{srv.desc}</p>
              </div>
              <a
                href={waLink(
                  `Hola ${BUSINESS.name}, quiero información y presupuesto sobre: *${srv.title}*.`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 hover:bg-emerald-500 text-slate-200 hover:text-slate-950 py-2.5 text-xs font-extrabold transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Cotizar por WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
