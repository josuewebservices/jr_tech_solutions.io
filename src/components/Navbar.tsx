import React, { useState } from 'react';
import { MapPin, Menu, Search, X } from 'lucide-react';
import { BUSINESS } from '../data/catalog';

interface NavbarProps {
  onOpenTracker: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTracker }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#servicios', label: 'Servicios' },
    { href: '#horarios', label: 'Horarios' },
    { href: '#preguntas', label: 'Preguntas' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F7F8FA]/92 backdrop-blur-md border-b border-slate-200/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#inicio" className="flex items-center gap-3 min-w-0 group">
          <div className="w-9 h-9 rounded-xl bg-[#0F172A] text-white flex flex-col items-center justify-center shrink-0 transition-transform group-hover:scale-[1.03]">
            <span className="font-display font-bold text-xs tracking-tight leading-none">JR</span>
            <span className="w-3.5 h-[2.5px] rounded-full bg-[#3B82F6] mt-0.5" />
          </div>
          <div className="min-w-0">
            <p className="font-display font-bold text-sm sm:text-base text-[#0F172A] leading-tight truncate">
              {BUSINESS.name}
            </p>
            <p className="flex items-center gap-1 text-[11px] text-[#475569] font-medium truncate">
              <MapPin className="w-3 h-3 text-[#1D4ED8] shrink-0" />
              {BUSINESS.city}
            </p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#475569]" aria-label="Navegación principal">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#0F172A] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            id="nav-track-order-btn"
            onClick={onOpenTracker}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0F172A] font-semibold px-3.5 py-2 text-xs transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-[#475569]" />
            Rastrear orden
          </button>
          <a
            href="#cotizador"
            className="inline-flex items-center rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold px-4 py-2 text-xs transition-colors"
          >
            Cotizar ahora
          </a>
        </div>

        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenTracker}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]"
          >
            <Search className="w-3.5 h-3.5 text-[#475569]" />
            Rastrear
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="p-2 rounded-lg text-[#0F172A] hover:bg-slate-200/70 transition-colors"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-[#F7F8FA] px-4 py-3 space-y-1">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0F172A] hover:bg-slate-200/60"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#cotizador"
            onClick={() => setMenuOpen(false)}
            className="block text-center mt-2 rounded-xl bg-[#0F172A] text-white font-semibold py-2.5 text-sm"
          >
            Ir al cotizador
          </a>
        </div>
      )}
    </header>
  );
};
