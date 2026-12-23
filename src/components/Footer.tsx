import React from 'react';
import { MapPin, MessageCircle, Search } from 'lucide-react';
import { BUSINESS, SERVICE_CATEGORIES, waLink, type DeviceType } from '../data/catalog';

interface FooterProps {
  onSelectServiceTab: (tab: DeviceType) => void;
  onOpenTracker: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectServiceTab, onOpenTracker }) => {
  return (
    <>
      <footer className="bg-[#EDF0F5] border-t border-slate-200 pt-12 pb-24 md:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0F172A] text-white flex flex-col items-center justify-center">
                <span className="font-display font-bold text-[11px] leading-none">JR</span>
                <span className="w-3 h-[2px] rounded-full bg-[#3B82F6] mt-0.5" />
              </div>
              <span className="font-display font-bold text-base text-[#0F172A]">
                {BUSINESS.name}
              </span>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              Reparación de celulares, tablets, laptops y sistemas en {BUSINESS.locationFull}.
              Repuestos de alta calidad, orientación técnica clara y prueba completa al entregar.
            </p>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-mono font-bold text-[#0F172A] uppercase tracking-wider">Servicios</p>
            <ul className="space-y-2 text-[#475569]">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceTab(cat.id)}
                    className="hover:text-[#0F172A] font-medium transition-colors"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-mono font-bold text-[#0F172A] uppercase tracking-wider">Accesos</p>
            <ul className="space-y-2 text-[#475569]">
              <li>
                <a href="#cotizador" className="hover:text-[#0F172A] font-medium transition-colors">
                  Cotizador rápido
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTracker}
                  className="hover:text-[#0F172A] font-medium transition-colors"
                >
                  Rastrear mi orden
                </button>
              </li>
              <li>
                <a href="#horarios" className="hover:text-[#0F172A] font-medium transition-colors">
                  Horarios de atención
                </a>
              </li>
              <li>
                <a href="#preguntas" className="hover:text-[#0F172A] font-medium transition-colors">
                  Preguntas frecuentes
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-xs text-[#475569]">
            <p className="font-mono font-bold text-[#0F172A] uppercase tracking-wider">Contacto</p>
            <a
              href={waLink('Hola Jr Tech Solutions, necesito orientación o cotizar un servicio técnico.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#15803D] hover:text-[#166534] font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {BUSINESS.whatsappDisplay}
            </a>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#1D4ED8]" />
              <span>{BUSINESS.locationFull}</span>
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 pt-5 border-t border-slate-300/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#475569]">
          <span>
            © {new Date().getFullYear()} {BUSINESS.name}. Todos los derechos reservados.
          </span>
          <span className="font-mono">El Alto, La Paz · Bolivia</span>
        </div>
      </footer>

      {/* Mobile sticky bottom action bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F7F8FA]/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 safe-pb">
        <div className="flex gap-2">
          <a
            href="#cotizador"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] text-white font-bold py-2.5 text-xs shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Cotizar equipo
          </a>
          <button
            type="button"
            onClick={onOpenTracker}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white border border-slate-300 text-[#0F172A] font-bold px-4 py-2.5 text-xs"
          >
            <Search className="w-4 h-4 text-[#475569]" />
            Rastrear
          </button>
        </div>
      </div>
    </>
  );
};
