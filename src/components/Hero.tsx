import React from 'react';
import {
  CheckCircle2,
  Clock,
  Laptop,
  MessageCircle,
  Search,
  ShieldCheck,
  Smartphone,
  Tablet
} from 'lucide-react';
import { BUSINESS, waLink } from '../data/catalog';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24">
      {/* Subtle radial lights */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[500px] h-[500px] rounded-full bg-sky-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center relative z-10">
        {/* Left copy */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 border border-sky-400/30 px-3.5 py-1.5 text-xs font-bold text-sky-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Atención rápida y directa · {BUSINESS.hours}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            Reparamos tu <span className="text-sky-400">celular, tablet o computadora</span> rápido y con garantía
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            En <strong className="text-white">{BUSINESS.name}</strong> te decimos el costo claro antes
            de reparar, cuidamos tu información y te permitimos rastrear tu equipo en línea con tu
            código de orden.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href={waLink('Hola Jr Tech Solutions, necesito cotizar la reparación de mi equipo.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-4 text-sm sm:text-base shadow-xl shadow-emerald-500/25 transition active:scale-[0.99]"
            >
              <MessageCircle className="w-5 h-5" />
              Cotizar por WhatsApp
            </a>
            <a
              href="#rastrear"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-white font-bold px-6 py-4 text-sm sm:text-base transition"
            >
              <Search className="w-5 h-5 text-sky-400" />
              Rastrear mi Equipo
            </a>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm text-slate-300 font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Garantía escrita
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-sky-400" /> Reparaciones el mismo día
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" /> Seguimiento por QR
            </span>
          </div>
        </div>

        {/* Right visual card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-900/60 border border-slate-700/80 p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                  Seguimiento en vivo
                </p>
                <p className="font-mono font-black text-white text-lg">ORDEN JRT-1001</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                Listo para retiro
              </span>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between text-slate-300">
                <span>Equipo</span>
                <span className="font-bold text-white">Samsung Galaxy A54</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Servicio</span>
                <span className="font-bold text-white">Pantalla OLED Original</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Garantía incluida</span>
                <span className="font-bold text-emerald-400">90 días</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1.5">
                <span>Recibido</span>
                <span>Diagnóstico</span>
                <span>Reparando</span>
                <span className="text-emerald-400">¡Listo!</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="rounded-xl bg-slate-800/70 p-2.5 text-center">
                <Smartphone className="w-5 h-5 text-sky-400 mx-auto mb-1" />
                <p className="text-[11px] font-bold text-slate-200">Celulares</p>
              </div>
              <div className="rounded-xl bg-slate-800/70 p-2.5 text-center">
                <Tablet className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                <p className="text-[11px] font-bold text-slate-200">Tablets</p>
              </div>
              <div className="rounded-xl bg-slate-800/70 p-2.5 text-center">
                <Laptop className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                <p className="text-[11px] font-bold text-slate-200">PC / Laptops</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
