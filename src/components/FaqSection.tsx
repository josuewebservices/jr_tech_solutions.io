import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { COMPATIBLE_BRANDS, FAQS } from '../data/catalog';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="preguntas" className="py-14 sm:py-20 bg-[#F7F8FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 min-w-0 space-y-5">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
              Dudas frecuentes
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F172A]">
              Respuestas claras antes de escribir
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Atendemos las principales marcas de celulares, tablets y laptops, además de sistemas
              Windows y macOS, siempre con explicación sencilla sobre tu equipo.
            </p>
          </div>

          <div className="pt-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#475569] mb-2.5">
              Marcas habituales
            </p>
            <div className="flex flex-wrap gap-1.5">
              {COMPATIBLE_BRANDS.map((brand) => (
                <span
                  key={brand}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#0F172A]"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0 divide-y divide-slate-200 border-y border-slate-200">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left group"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#475569] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm text-[#475569] leading-relaxed pr-6">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
