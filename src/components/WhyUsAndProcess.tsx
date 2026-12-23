import React from 'react';
import { Award, CheckCircle2, Lock, QrCode, Wrench } from 'lucide-react';

export const WhyUsAndProcess: React.FC = () => {
  return (
    <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
      {/* 3-step process */}
      <div>
        <div className="text-center mb-8 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
            Fácil y directo
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
            Tu solución en 3 pasos claros
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              num: '01',
              title: 'Escríbenos o cotiza arriba',
              desc: 'Cuéntanos qué equipo o sistema necesitas atender y te confirmamos el presupuesto antes de trabajar.'
            },
            {
              num: '02',
              title: 'Diagnóstico y seguimiento QR',
              desc: 'Registramos tu equipo con checklist y te damos un código QR para seguir el avance en línea.'
            },
            {
              num: '03',
              title: 'Entrega probada contigo',
              desc: 'Probamos el equipo al 100% frente a ti antes de retirar, para que salgas totalmente conforme.'
            }
          ].map((item) => (
            <div
              key={item.num}
              className="rounded-3xl bg-[#121215] border border-zinc-800 p-6 space-y-3"
            >
              <span className="inline-block font-mono font-extrabold text-3xl text-emerald-400/90">
                {item.num}
              </span>
              <h3 className="font-display font-bold text-white text-lg">{item.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Trust Pillars */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            Icon: CheckCircle2,
            title: 'Prueba Presencial al Retirar',
            desc: 'Sin letras chicas: verificamos cada función contigo al entregar tu equipo (repuestos sin garantía post-retiro por sellos de importadora).'
          },
          {
            Icon: QrCode,
            title: 'Transparencia Total',
            desc: 'Consulta estado, detalle técnico y saldo exacto en cualquier momento con tu código.'
          },
          {
            Icon: Wrench,
            title: 'Hardware y Sistemas',
            desc: 'Atendemos celulares, tablets, laptops/PC y también software, optimización y sistemas.'
          },
          {
            Icon: Lock,
            title: 'Privacidad Garantizada',
            desc: 'Tus fotos, archivos y cuentas personales se manejan con total cuidado y respeto.'
          }
        ].map(({ Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl bg-[#121215] border border-zinc-800 p-5 space-y-2.5"
          >
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 text-emerald-400 flex items-center justify-center">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-white text-sm">{title}</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-[#121215] border border-zinc-800 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-bold text-white text-lg">
              ¿Necesitas reparar tu laptop, celular o instalar tu sistema?
            </h3>
            <p className="text-sm text-zinc-400">
              Escríbenos ahora y te confirmamos disponibilidad, horarios y costo estimado.
            </p>
          </div>
        </div>
        <a
          href="#cotizador"
          className="shrink-0 rounded-2xl bg-white hover:bg-zinc-200 text-zinc-950 font-extrabold px-6 py-3 text-sm transition"
        >
          Cotizar ahora
        </a>
      </div>
    </section>
  );
};
