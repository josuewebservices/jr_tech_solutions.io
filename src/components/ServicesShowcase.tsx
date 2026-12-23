import React from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { SERVICE_CATEGORIES, type DeviceType } from '../data/catalog';

interface ServicesShowcaseProps {
  activeTab: DeviceType;
  onTabChange: (tab: DeviceType) => void;
  onQuoteService: (device: DeviceType, issueLabel: string) => void;
}

export const ServicesShowcase: React.FC<ServicesShowcaseProps> = ({
  activeTab,
  onTabChange,
  onQuoteService
}) => {
  const category = SERVICE_CATEGORIES.find((c) => c.id === activeTab) ?? SERVICE_CATEGORIES[0];

  return (
    <section id="servicios" className="py-14 sm:py-20 border-t border-stone-200/80 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C85A28]">
              Servicios y tarifas base
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#121417]">
              Qué reparamos y cuánto tarda
            </h2>
          </div>

          {/* Responsive 2x2 grid on mobile (zero overflow/clipping), inline bar on sm+ */}
          <div
            role="tablist"
            aria-label="Categorías de servicio"
            className="grid grid-cols-2 sm:inline-flex rounded-2xl bg-[#F6F5F1] border border-stone-200 p-1 gap-1"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const selected = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onTabChange(cat.id)}
                  className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                    selected
                      ? 'bg-[#141619] text-white shadow-sm'
                      : 'text-[#525866] hover:text-[#121417]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Editorial photo + context */}
          <div className="lg:col-span-5 min-w-0 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-[#F6F5F1]">
              <img
                src={category.image}
                alt={category.imageAlt}
                width={1000}
                height={750}
                className="w-full h-56 sm:h-72 object-cover"
                loading="lazy"
              />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display font-bold text-lg text-[#121417]">
                {category.captionTitle}
              </h3>
              <p className="text-sm text-[#525866] leading-relaxed">{category.captionDesc}</p>
            </div>
          </div>

          {/* Clean scannable service ledger (no monotonous heavy cards or repeated green CTAs) */}
          <div className="lg:col-span-7 min-w-0 divide-y divide-stone-200 border-y border-stone-200">
            {category.items.map((item) => (
              <div
                key={item.title}
                className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="space-y-1 min-w-0">
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#121417]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525866] leading-relaxed max-w-lg">
                    {item.desc}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-1 sm:pt-0">
                  <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-0.5 font-mono">
                    <span className="text-sm font-bold text-[#121417]">{item.price}</span>
                    <span className="text-[11px] text-[#525866] inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.time}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onQuoteService(category.id, item.issueMatch)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#C85A28] hover:text-[#121417] transition-colors"
                  >
                    Cotizar
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
