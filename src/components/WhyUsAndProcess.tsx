import React from 'react';
import { Award, Lock, QrCode, ShieldCheck, Wrench } from 'lucide-react';

export const WhyUsAndProcess: React.FC = () => {
  return (
    <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
      {/* 3-step process */}
      <div>
        <div className="text-center mb-8 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-400">
            Fácil y sin vueltas
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Tu equipo reparado en 3 pasos
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              num: '01',
              title: 'Escríbenos o cotiza arriba',
              desc: 'Cuéntanos qué marca y falla tiene tu equipo y recibe una estimación clara en minutos.'
            },
            {
              num: '02',
              title: 'Diagnóstico y seguimiento QR',
              desc: 'Registramos tu equipo con checklist, te enviamos tu ticket y sigues el avance en línea.'
            },
            {
              num: '03',
              title: 'Entrega probada y con garantía',
              desc: 'Te avisamos apenas esté listo, lo pruebas frente a nosotros y te lo llevas garantizado.'
            }
          ].map((item) => (
            <div
              key={item.num}
              className="rounded-3xl bg-[#0F172A] border border-slate-800 p-6 space-y-3"
            >
              <span className="inline-block font-mono font-black text-3xl text-sky-500/80">
                {item.num}
              </span>
              <h3 className="font-extrabold text-white text-lg">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Trust Pillars */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            Icon: QrCode,
            title: 'Transparencia Total',
            desc: 'Consulta estado, diagnóstico y saldo exacto con tu código de ticket.'
          },
          {
            Icon: Wrench,
            title: 'Repuestos de Calidad',
            desc: 'Trabajamos con componentes seleccionados y probados antes de entregar.'
          },
          {
            Icon: Lock,
            title: 'Privacidad Garantizada',
            desc: 'Tus fotos, chats y archivos personales se mantienen totalmente seguros.'
          },
          {
            Icon: ShieldCheck,
            title: 'Garantía Escrita',
            desc: 'Respaldo real en cada reparación para que salgas con total tranquilidad.'
          }
        ].map(({ Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 space-y-2.5"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-white text-sm">{title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-sky-600/20 via-blue-600/20 to-emerald-600/20 border border-sky-500/30 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-500 text-slate-950 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black text-white text-lg">¿Necesitas atención urgente hoy?</h3>
            <p className="text-sm text-slate-300">
              Escríbenos ahora y te confirmamos disponibilidad y repuesto en minutos.
            </p>
          </div>
        </div>
        <a
          href="#cotizador"
          className="shrink-0 rounded-2xl bg-white hover:bg-slate-100 text-slate-950 font-extrabold px-6 py-3 text-sm transition"
        >
          Cotizar ahora
        </a>
      </div>
    </section>
  );
};
