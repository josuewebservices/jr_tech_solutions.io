import React from 'react';
import { Clock, MapPin, MessageCircle, Search, Wrench } from 'lucide-react';
import { BUSINESS, waLink } from '../data/catalog';

export const FooterAndFloatingCTA: React.FC = () => {
  return (
    <>
      <footer className="bg-[#050506] border-t border-zinc-800 pt-12 pb-28 md:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center relative">
                <Wrench className="w-4 h-4 text-zinc-950" strokeWidth={2.5} />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#050506]" />
              </div>
              <span className="font-display font-bold text-white text-lg">{BUSINESS.name}</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Hardware y sistemas: celulares, tablets, laptops, PC y software. Trabajo honesto y
              prueba completa al entregar.
            </p>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-extrabold text-white uppercase tracking-wider">Servicios</p>
            <ul className="space-y-1.5 text-zinc-400">
              <li>
                <a href="#servicios" className="hover:text-white">
                  Reparación de Celulares
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-white">
                  Reparación de Tablets / iPad
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-white">
                  Laptops y PC
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-white">
                  Sistemas y Software
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-extrabold text-white uppercase tracking-wider">Enlaces rápidos</p>
            <ul className="space-y-1.5 text-zinc-400">
              <li>
                <a href="#cotizador" className="hover:text-white">
                  Cotizador Express
                </a>
              </li>
              <li>
                <a href="#rastrear" className="hover:text-white">
                  Rastrear mi Equipo
                </a>
              </li>
              <li>
                <a href="#preguntas" className="hover:text-white">
                  Política de entrega y FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-xs text-zinc-400">
            <p className="font-extrabold text-white uppercase tracking-wider">Contacto Directo</p>
            <a
              href={waLink('Hola Jr Tech Solutions, necesito consultar sobre un equipo o sistema.')}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-emerald-400 font-extrabold text-sm hover:text-emerald-300"
            >
              <MessageCircle className="w-4 h-4" />
              {BUSINESS.whatsappDisplay}
            </a>
            <a
              href={waLink('Hola Jr Tech Solutions, quisiera ver sus horarios de atención.')}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-2 hover:text-white transition"
            >
              <Clock className="w-4 h-4 shrink-0 mt-0.5 text-zinc-400" />
              <span>{BUSINESS.hours}</span>
            </a>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-zinc-400" />
              {BUSINESS.location}
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-zinc-800/80 text-center text-[11px] text-zinc-500">
          © {new Date().getFullYear()} {BUSINESS.name}. Todos los derechos reservados.
        </div>
      </footer>

      {/* Desktop floating WhatsApp button */}
      <a
        href={waLink('Hola Jr Tech Solutions, quiero cotizar una reparación o servicio.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir por WhatsApp"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold pl-4 pr-5 py-3.5 shadow-2xl shadow-emerald-500/25 transition hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="text-sm">WhatsApp</span>
      </a>

      {/* Mobile sticky bottom conversion bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#09090B]/95 backdrop-blur-lg border-t border-zinc-800 px-3 py-2.5 safe-pb">
        <div className="flex gap-2">
          <a
            href={waLink('Hola Jr Tech Solutions, quiero cotizar mi equipo.')}
            target="_blank"
            rel="noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 text-zinc-950 font-extrabold py-3 text-xs shadow-lg shadow-emerald-500/15"
          >
            <MessageCircle className="w-4 h-4" />
            Cotizar por WhatsApp
          </a>
          <a
            href="#rastrear"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-bold px-4 py-3 text-xs"
          >
            <Search className="w-4 h-4 text-zinc-200" />
            Rastrear
          </a>
        </div>
      </div>
    </>
  );
};
