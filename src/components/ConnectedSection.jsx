import React, { useState } from 'react';
import { ChevronDown, ArrowRight, Users, Sprout, MapPinned, Building2 } from 'lucide-react';

const facts = [
  { icon: Users, value: '296', title: 'Postos de trabalho', text: '62 colaboradores diretos e 234 indiretos, beneficiando cerca de 1.800 familiares.' },
  { icon: Sprout, value: '510', title: 'Agricultores no Pinduka', text: 'Pequenos produtores cadastrados em 765 hectares, com compra da produção garantida.' },
  { icon: MapPinned, value: '28 km', title: 'Do Corredor do Lobito', text: 'Fazenda Victória, em Bailundo, a poucos quilómetros da estação do Cachiungo.' },
  { icon: Building2, value: '2', title: 'Bases logísticas', text: 'Huambo para beneficiamento primário e Luanda para beneficiamento final e distribuição.' },
];

const steps = [
  {
    n: '01',
    title: 'Produção própria',
    text: 'A Fazenda Victória produz em escala e serve de campo de ensaio para sementes, corretivos e boas práticas.',
    image: '/images/A0042.jpg',
  },
  {
    n: '02',
    title: 'Fomento a pequenos agricultores',
    text: 'Através do Projeto Pinduka entregamos insumos, damos acompanhamento técnico e compramos a produção.',
    image: '/images/A0046.jpg',
  },
  {
    n: '03',
    title: 'Beneficiamento no Huambo',
    text: 'Toda a colheita segue para a base logística do Huambo, onde é recebida, selecionada e preparada.',
    image: '/images/A0050.jpg',
  },
  {
    n: '04',
    title: 'Distribuição a partir de Luanda',
    text: 'O beneficiamento final e a entrega aos supermercados e clientes são feitos a partir da base de Luanda.',
    image: '/images/A0054.jpg',
  },
];

export default function ConnectedSection({ onNavigate }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-agro-950 text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="grid lg:grid-cols-2 gap-8 items-end mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading leading-tight">
            A cadeia agrícola <span className="text-harvest-400">mais conectada</span> de Angola
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed">
            Da semente à prateleira, a Mitagro integra produção, pequenos produtores, logística e distribuição num único fluxo.
          </p>
        </div>

        {/* Key facts */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden mb-20">
          {facts.map((f) => (
            <div key={f.title} className="bg-agro-950 p-7 space-y-3 hover:bg-agro-900/60 transition">
              <f.icon className="w-7 h-7 text-agro-400" />
              <div className="text-4xl font-black font-heading text-white">{f.value}</div>
              <h3 className="font-bold text-white">{f.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>

        {/* Accordion + image */}
        <div className="grid lg:grid-cols-2 gap-12 lg:items-center">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-2">Como funciona o nosso ciclo</h3>
            <p className="text-slate-400 mb-8">Quatro etapas que garantem qualidade e escoamento.</p>

            <ul className="border-t border-white/15">
              {steps.map((s, i) => (
                <li key={s.n} className="border-b border-white/15">
                  <button
                    onClick={() => setOpen(i)}
                    aria-expanded={open === i}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className={`text-sm font-bold transition ${open === i ? 'text-harvest-400' : 'text-white/40'}`}>{s.n}</span>
                      <span className={`text-lg sm:text-xl font-semibold transition ${open === i ? 'text-white' : 'text-white/70'}`}>{s.title}</span>
                    </span>
                    <ChevronDown className={`w-5 h-5 shrink-0 transition ${open === i ? 'rotate-180 text-harvest-400' : 'text-white/50'}`} />
                  </button>
                  {open === i && (
                    <div className="pb-6 pl-10 animate-fadeIn">
                      <p className="text-slate-300 leading-relaxed">{s.text}</p>
                      {/* Mobile image */}
                      <img src={s.image} alt={s.title} className="lg:hidden mt-4 rounded-xl w-full h-48 object-cover" />
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <button
              onClick={() => onNavigate('projetos')}
              className="mt-8 inline-flex items-center gap-2 bg-harvest-500 hover:bg-harvest-400 text-agro-950 font-bold px-7 py-3.5 rounded-full transition"
            >
              Explore os nossos projetos <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Desktop image stack */}
          <div className="hidden lg:block relative aspect-[5/4] rounded-3xl overflow-hidden bg-agro-900 shadow-2xl">
            {steps.map((s, i) => (
              <img
                key={s.n}
                src={s.image}
                alt={s.title}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${open === i ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-agro-950/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-harvest-400 text-sm font-bold">{steps[open].n}</span>
              <p className="text-xl font-bold font-heading">{steps[open].title}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
