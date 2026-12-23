import React from 'react';
import { Clock, MapPin, MessageCircle, Search, Wrench } from 'lucide-react';
import { BUSINESS, waLink } from '../data/catalog';

export const FooterAndFloatingCTA: React.FC = () => {
  return (
    <>
      <footer className="bg-[#070B14] border-t border-slate-800 pt-12 pb-28 md:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center">
                <Wrench className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-white text-lg">{BUSINESS.name}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Servicio técnico especializado en celulares, tablets y computadoras. Calidad,
              rapidez y garantía real.
            </p>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-extrabold text-white uppercase tracking-wider">Servicios</p>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <a href="#servicios" className="hover:text-sky-400">
                  Reparación de Celulares
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-sky-400">
                  Reparación de Tablets / iPad
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-sky-400">
                  Mantenimiento de Laptops y PC
                </a>
              </li>
              <li>
                <a href="#cotizador" className="hover:text-sky-400">
                  Cotizador Rápido
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-extrabold text-white uppercase tracking-wider">Enlaces rápidos</p>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <a href="#rastrear" className="hover:text-sky-400">
                  Rastrear mi Equipo
                </a>
              </li>
              <li>
                <a href="#preguntas" className="hover:text-sky-400">
                  Preguntas Frecuentes
                </a>
              </li>
              <li>
                <a
                  href={waLink('Hola Jr Tech Solutions, quiero consultar sobre garantía o soporte.')}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-400"
                >
                  Soporte por WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-xs text-slate-400">
            <p className="font-extrabold text-white uppercase tracking-wider">Contacto Directo</p>
            <a
              href={waLink('Hola Jr Tech Solutions, necesito ayuda con mi equipo.')}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-emerald-400 font-extrabold text-sm hover:text-emerald-300"
            >
              <MessageCircle className="w-4 h-4" />
              {BUSINESS.whatsappDisplay}
            </a>
            <p className="flex items-start gap-2">
              <Clock className="w-4 h-4 shrink-0 mt-0.5 text-sky-400" />
              {BUSINESS.hours}
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-sky-400" />
              {BUSINESS.location}
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-slate-800/80 text-center text-[11px] text-slate-500">
          © {new Date().getFullYear()} {BUSINESS.name}. Todos los derechos reservados.
        </div>
      </footer>

      {/* Desktop floating WhatsApp button */}
      <a
        href={waLink('Hola Jr Tech Solutions, quiero cotizar una reparación.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir por WhatsApp"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold pl-4 pr-5 py-3.5 shadow-2xl shadow-emerald-500/30 transition hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="text-sm">WhatsApp</span>
      </a>

      {/* Mobile sticky bottom conversion bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B1120]/95 backdrop-blur-lg border-t border-slate-800 px-3 py-2.5 safe-pb">
        <div className="flex gap-2">
          <a
            href={waLink('Hola Jr Tech Solutions, quiero cotizar mi equipo.')}
            target="_blank"
            rel="noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold py-3 text-xs shadow-lg shadow-emerald-500/20"
          >
            <MessageCircle className="w-4 h-4" />
            Cotizar por WhatsApp
          </a>
          <a
            href="#rastrear"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-bold px-4 py-3 text-xs"
          >
            <Search className="w-4 h-4 text-sky-400" />
            Rastrear
          </a>
        </div>
      </div>
    </>
  );
};
