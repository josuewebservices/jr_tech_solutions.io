import React from 'react';
import {
  CheckCircle2,
  Cpu,
  Laptop,
  MessageCircle,
  Search,
  Smartphone,
  Tablet,
  Terminal
} from 'lucide-react';
import { BUSINESS, waLink } from '../data/catalog';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative overflow-hidden bg-tech-grid pt-12 pb-16 sm:pt-20 sm:pb-24">
      {/* Subtle amber & warm copper ambient glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-orange-500/10 blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center relative z-10">
        {/* Left copy */}
        <div className="lg:col-span-7 space-y-6">
          <a
            href={waLink('Hola Jr Tech Solutions, quiero consultar sus horarios de atención.')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-400/30 px-3.5 py-1.5 text-xs font-bold text-amber-300 hover:bg-amber-500/15 transition"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Hardware y Sistemas · Ver horarios en WhatsApp Business
          </a>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
            Reparamos tu{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500">
              celular, tablet, laptop
            </span>{' '}
            y sistemas con total claridad
          </h1>

          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            En <strong className="text-white">{BUSINESS.name}</strong> combinamos reparación física
            de precisión y soporte de <strong className="text-zinc-100">sistemas / software</strong>.
            Te damos precio claro antes de trabajar, probamos todo contigo al entregar y sigues tu
            orden en línea por código QR.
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
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold px-6 py-4 text-sm sm:text-base transition"
            >
              <Search className="w-5 h-5 text-amber-400" />
              Rastrear mi Equipo
            </a>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm text-zinc-300 font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-amber-400" /> Prueba completa al entregar
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-orange-400" /> Hardware y Sistemas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Search className="w-4 h-4 text-amber-300" /> Seguimiento por QR
            </span>
          </div>
        </div>

        {/* Right visual card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl bg-[#111114] border border-zinc-800 p-5 sm:p-6 shadow-2xl shadow-black/50 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  Seguimiento en vivo
                </p>
                <p className="font-mono font-extrabold text-white text-lg">ORDEN JRT-1001</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                Listo para retiro
              </span>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between text-zinc-400">
                <span>Equipo</span>
                <span className="font-bold text-white">Samsung Galaxy A54</span>
              </div>
              <div className="flex items-center justify-between text-zinc-400">
                <span>Trabajo</span>
                <span className="font-bold text-white">Pantalla OLED instalada</span>
              </div>
              <div className="flex items-center justify-between text-zinc-400">
                <span>Entrega</span>
                <span className="font-bold text-amber-400">100% probado presencial</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="flex justify-between text-[10px] font-bold text-zinc-500 mb-1.5">
                <span>Recibido</span>
                <span>Diagnóstico</span>
                <span>En proceso</span>
                <span className="text-amber-400">¡Listo!</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-400" />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
              <div className="rounded-xl bg-zinc-900 border border-zinc-800/80 p-2.5 text-center">
                <Smartphone className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                <p className="text-[10px] font-bold text-zinc-200">Celulares</p>
              </div>
              <div className="rounded-xl bg-zinc-900 border border-zinc-800/80 p-2.5 text-center">
                <Tablet className="w-4 h-4 text-orange-400 mx-auto mb-1" />
                <p className="text-[10px] font-bold text-zinc-200">Tablets</p>
              </div>
              <div className="rounded-xl bg-zinc-900 border border-zinc-800/80 p-2.5 text-center">
                <Laptop className="w-4 h-4 text-amber-300 mx-auto mb-1" />
                <p className="text-[10px] font-bold text-zinc-200">Laptops/PC</p>
              </div>
              <div className="rounded-xl bg-zinc-900 border border-zinc-800/80 p-2.5 text-center">
                <Terminal className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                <p className="text-[10px] font-bold text-zinc-200">Sistemas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
