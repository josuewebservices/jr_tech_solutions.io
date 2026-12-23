import React, { useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { FAQS, REVIEWS } from '../data/catalog';

export const TestimonialsAndFaq: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="preguntas" className="py-16 bg-zinc-950/60 border-t border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Reviews */}
        <div>
          <div className="text-center mb-8 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
              Confianza real
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
              Lo que dicen nuestros clientes
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REVIEWS.map((rev) => (
              <div
                key={rev.name}
                className="rounded-2xl bg-[#121215] border border-zinc-800 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex gap-0.5 text-emerald-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-emerald-400" />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">“{rev.text}”</p>
                </div>
                <div className="border-t border-zinc-800 pt-3">
                  <p className="font-display font-bold text-white text-sm">{rev.name}</p>
                  <p className="text-[11px] text-zinc-400 font-semibold">{rev.device}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
              Dudas frecuentes
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
              Preguntas Frecuentes
            </h2>
          </div>

          <div className="space-y-2.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-[#121215] border border-zinc-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left font-bold text-sm text-white hover:bg-zinc-900/70 transition"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-emerald-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-zinc-800/70 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
