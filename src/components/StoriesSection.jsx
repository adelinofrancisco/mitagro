import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const stories = [
  {
    tag: 'Fazenda Victória',
    title: 'Produção em escala no coração do Huambo',
    text: 'Em Bailundo, entre os rios Tchitonga e Esfinge, produzimos para as redes de supermercados e formamos pequenos agricultores.',
    image: '/servicos/irrigacao-aspersao.jpg',
  },
  {
    tag: 'Blocos Compactos',
    title: 'Agricultores com compra garantida',
    text: 'Desde 2018, fornecemos insumos e acompanhamento técnico e escoamos a produção das famílias camponesas.',
    image: '/galeria/cebola-colheita.jpg',
  },
  {
    tag: 'Comunidades',
    title: 'Cerca de 4.050 famílias beneficiadas',
    text: 'O trabalho da Mitagro integra as populações rurais no mercado de trabalho e gera rendimento local.',
    image: '/images/A0050.jpg',
  },
];

export default function StoriesSection({ onNavigate }) {
  const ref = useRef(null);
  const scrollBy = (dir) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * (el.firstChild?.clientWidth || 320), behavior: 'smooth' });
  };

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900">Impacto real no campo</h2>
            <p className="mt-3 text-slate-600 text-lg">Veja como o nosso trabalho transforma a produção e a vida das comunidades rurais.</p>
          </div>
          <div className="hidden sm:flex gap-2">
            <button onClick={() => scrollBy(-1)} aria-label="Anterior" className="w-11 h-11 rounded-full border border-slate-300 hover:border-agro-600 hover:text-agro-700 flex items-center justify-center transition">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => scrollBy(1)} aria-label="Seguinte" className="w-11 h-11 rounded-full border border-slate-300 hover:border-agro-600 hover:text-agro-700 flex items-center justify-center transition">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div ref={ref} className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {stories.map((s) => (
            <article key={s.title} className="snap-start shrink-0 w-[85%] sm:w-[48%] lg:w-[calc((100%-3rem)/3)] group">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-4 left-4 bg-white/95 text-agro-800 text-xs font-bold px-3 py-1 rounded-full">{s.tag}</span>
              </div>
              <h3 className="mt-5 text-xl font-bold font-heading text-slate-900">{s.title}</h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">{s.text}</p>
              <button
                onClick={() => onNavigate('projetos')}
                className="mt-4 inline-block text-agro-700 hover:text-agro-900 font-semibold text-sm underline decoration-agro-600/30 hover:decoration-agro-700 underline-offset-4 transition-colors"
              >
                Saiba mais
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
