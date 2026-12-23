import React, { useState } from 'react';
import { Menu, MessageCircle, Wrench, X } from 'lucide-react';
import { BUSINESS, waLink } from '../data/catalog';

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { href: '#cotizador', label: 'Cotizar' },
    { href: '#servicios', label: 'Servicios' },
    { href: '#rastrear', label: 'Rastrear Equipo' },
    { href: '#preguntas', label: 'Preguntas' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#09090B]/90 backdrop-blur-lg border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shadow-sm relative">
            <Wrench className="w-4 h-4 text-zinc-950" strokeWidth={2.5} />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#09090B]" />
          </div>
          <div className="leading-tight">
            <p className="font-display font-bold text-sm sm:text-base text-white tracking-tight">
              {BUSINESS.name}
            </p>
            <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
              Celulares · Tablets · Laptops · Sistemas
            </p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-zinc-400">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white transition">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={waLink('Hola Jr Tech Solutions, quiero consultar horarios o cotizar un servicio.')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold px-4 py-2 text-xs shadow-lg shadow-emerald-500/15 transition"
          >
            <MessageCircle className="w-4 h-4" />
            {BUSINESS.whatsappDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-xl text-zinc-200 hover:bg-zinc-900"
          aria-label="Abrir menú"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-zinc-800 bg-[#09090B] px-4 py-4 space-y-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-zinc-200 hover:bg-zinc-900 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href={waLink('Hola Jr Tech Solutions, quiero cotizar una reparación o consultar horarios.')}
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 text-zinc-950 font-extrabold py-3 text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp {BUSINESS.whatsappDisplay}
          </a>
        </div>
      )}
    </header>
  );
};
