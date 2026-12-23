import React from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Laptop,
  MessageCircle,
  Search,
  Smartphone,
  Tablet,
  Terminal
} from 'lucide-react';
import { BUSINESS, waLink, type DeviceType } from '../data/catalog';

interface HeroProps {
  onSelectCategory: (type: DeviceType) => void;
}

const QUICK_AREAS: Array<{
  id: DeviceType;
  title: string;
  desc: string;
  Icon: React.FC<{ className?: string }>;
}> = [
  {
    id: 'phone',
    title: 'Celulares',
    desc: 'Pantallas, baterías, pines de carga y placa',
    Icon: Smartphone
  },
  {
    id: 'computer',
    title: 'Laptops & PC',
    desc: 'SSD, RAM, limpieza térmica, pantallas y teclados',
    Icon: Laptop
  },
  {
    id: 'tablet',
    title: 'Tablets / iPad',
    desc: 'Glass táctil, baterías, puertos y botones',
    Icon: Tablet
  },
  {
    id: 'software',
    title: 'Sistemas y Software',
    desc: 'Windows, macOS, virus, respaldos y sistemas',
    Icon: Terminal
  }
];

export const Hero: React.FC<HeroProps> = ({ onSelectCategory }) => {
  return (
    <section id="inicio" className="relative overflow-hidden bg-tech-grid pt-12 pb-16 sm:pt-20 sm:pb-24">
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[420px] rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center relative z-10">
        {/* Left copy */}
        <div className="lg:col-span-7 space-y-6">
          <a
            href={waLink('Hola Jr Tech Solutions, quiero consultar sus horarios de atención.')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 px-3.5 py-1.5 text-xs font-semibold text-zinc-300 transition"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Hardware y Sistemas · Ver horarios en WhatsApp Business
          </a>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
            Reparamos tu{' '}
            <span className="text-emerald-400">celular, tablet, laptop</span> y sistemas con total
            claridad
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
            En <strong className="text-white">{BUSINESS.name}</strong> combinamos reparación física
            de precisión y soporte de <strong className="text-zinc-200">sistemas / software</strong>.
            Te confirmamos el precio real antes de empezar, probamos todo contigo al entregar y
            puedes consultar tu orden por código.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href={waLink('Hola Jr Tech Solutions, necesito cotizar un servicio para mi equipo.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold px-6 py-4 text-sm sm:text-base shadow-xl shadow-emerald-500/20 transition active:scale-[0.99]"
            >
              <MessageCircle className="w-5 h-5" />
              Cotizar por WhatsApp
            </a>
            <a
              href="#rastrear"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-bold px-6 py-4 text-sm sm:text-base transition"
            >
              <Search className="w-5 h-5 text-zinc-300" />
              Rastrear mi Equipo
            </a>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm text-zinc-300 font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Prueba completa al entregar
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-emerald-400" /> Hardware y Sistemas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Search className="w-4 h-4 text-emerald-400" /> Seguimiento por QR
            </span>
          </div>
        </div>

        {/* Right interactive selector card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl bg-[#121215] border border-zinc-800 p-5 sm:p-6 shadow-2xl shadow-black/60 space-y-3">
            <div className="pb-2 border-b border-zinc-800/80">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                Cotización rápida
              </p>
              <h2 className="font-display font-bold text-white text-lg">
                ¿Qué necesitas reparar o instalar hoy?
              </h2>
            </div>

            <div className="space-y-2">
              {QUICK_AREAS.map(({ id, title, desc, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectCategory(id)}
                  className="group w-full flex items-center justify-between gap-3 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800/90 border border-zinc-800 hover:border-emerald-500/40 p-3.5 text-left transition active:scale-[0.99]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-zinc-800 group-hover:bg-emerald-500/15 flex items-center justify-center shrink-0 transition">
                      <Icon className="w-5 h-5 text-white group-hover:text-emerald-400 transition" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-white">{title}</p>
                      <p className="text-[11px] text-zinc-400 truncate">{desc}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 shrink-0 transition" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
