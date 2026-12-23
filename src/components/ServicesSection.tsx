import React, { useState } from 'react';
import { Clock, Laptop, MessageCircle, Smartphone, Tablet, Terminal } from 'lucide-react';
import { BUSINESS, SERVICES_TABBED, waLink, type DeviceType } from '../data/catalog';

const TABS: Array<{ id: DeviceType; label: string; Icon: React.FC<{ className?: string }> }> = [
  { id: 'phone', label: 'Celulares', Icon: Smartphone },
  { id: 'tablet', label: 'Tablets', Icon: Tablet },
  { id: 'computer', label: 'Laptops & PC', Icon: Laptop },
  { id: 'software', label: 'Sistemas', Icon: Terminal }
];

export const ServicesSection: React.FC = () => {
  const [tab, setTab] = useState<DeviceType>('phone');

  return (
    <section id="servicios" className="py-16 bg-zinc-950/60 border-y border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
            Hardware y Software
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
            Servicios Especializados
          </h2>
          <p className="text-sm text-zinc-400">
            Desde reparación física de celulares y laptops hasta optimización, respaldo y sistemas.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-8 overflow-x-auto pb-1">
          <div className="inline-flex rounded-2xl bg-[#111114] border border-zinc-800 p-1 gap-1 min-w-max">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                  tab === id
                    ? 'bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/20'
                    : 'text-zinc-400 hover:text-white'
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
              className="rounded-2xl bg-[#111114] border border-zinc-800 hover:border-amber-500/50 p-5 flex flex-col justify-between gap-4 transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="inline-flex items-center gap-1 text-amber-400">
                    <Clock className="w-3.5 h-3.5" /> {srv.time}
                  </span>
                  <span className="text-emerald-400">{srv.priceHint}</span>
                </div>
                <h3 className="font-display font-bold text-white text-base leading-snug">
                  {srv.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{srv.desc}</p>
              </div>
              <a
                href={waLink(
                  `Hola ${BUSINESS.name}, quiero información y presupuesto sobre: *${srv.title}*.`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-900 border border-zinc-700 hover:bg-emerald-500 hover:border-emerald-500 text-zinc-200 hover:text-zinc-950 py-2.5 text-xs font-extrabold transition"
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
