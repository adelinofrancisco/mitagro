import React, { useState } from 'react';
import { ChevronDown, Users, Sprout, MapPinned, Building2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    headingStart: 'A cadeia agrícola ',
    headingHighlight: 'mais conectada',
    headingEnd: ' de Angola',
    subtitle: 'Da semente à prateleira, a Mitagro integra produção, pequenos produtores, logística e distribuição num único fluxo.',
    cycleTitle: 'Como funciona o nosso ciclo',
    cycleSubtitle: 'Quatro etapas que garantem qualidade e escoamento.',
    facts: [
      { icon: Users, value: '3.900', title: 'Postos de trabalho', text: '900 trabalhadores diretos e 3.000 eventuais gerados no campo, beneficiando cerca de 4.050 famílias no total.' },
      { icon: Sprout, value: '150', title: 'Agricultores nos Blocos Compactos', text: 'Pequenos produtores cadastrados em 765 hectares, com compra da produção garantida.' },
      { icon: MapPinned, value: '28 km', title: 'Do Corredor do Lobito', text: 'Fazenda Victória, em Bailundo, a poucos quilómetros da estação do Cachiungo.' },
      { icon: Building2, value: '2', title: 'Bases logísticas', text: 'Huambo para beneficiamento primário e Luanda para beneficiamento final e distribuição.' },
    ],
    steps: [
      {
        n: '01',
        title: 'Produção própria',
        text: 'A Fazenda Victória produz em escala e serve de campo de ensaio para sementes, corretivos e boas práticas.',
        image: '/servicos/preparacao-solo.jpg',
      },
      {
        n: '02',
        title: 'Fomento a pequenos agricultores',
        text: 'Através dos Blocos Compactos, damos acompanhamento técnico e compramos a produção.',
        image: '/images/A0040.jpg',
      },
      {
        n: '03',
        title: 'Beneficiamento no Huambo',
        text: 'Toda a colheita segue para a base logística do Huambo, onde é recebida, selecionada e preparada.',
        image: '/galeria/cebola-colheita.jpg',
      },
      {
        n: '04',
        title: 'Distribuição a partir de Luanda',
        text: 'O beneficiamento final e a entrega a grossistas e retalhistas são feitos a partir da base de Luanda.',
        image: '/galeria/cenoura-colheita.jpg',
      },
    ],
  },
  en: {
    headingStart: 'Angola’s ',
    headingHighlight: 'most connected',
    headingEnd: ' agricultural chain',
    subtitle: 'From seed to shelf, Mitagro integrates own production, smallholder farmers, logistics and distribution in a single flow.',
    cycleTitle: 'How our cycle works',
    cycleSubtitle: 'Four stages that guarantee quality and market supply.',
    facts: [
      { icon: Users, value: '3,900', title: 'Jobs created', text: '900 direct workers and 3,000 seasonal workers in the field, benefiting around 4,050 families in total.' },
      { icon: Sprout, value: '150', title: 'Farmers in Compact Blocks', text: 'Registered smallholder producers across 765 hectares, with guaranteed purchase of their harvest.' },
      { icon: MapPinned, value: '28 km', title: 'From the Lobito Corridor', text: 'Victoria Farm, in Bailundo, just a few kilometres from Cachiungo railway station.' },
      { icon: Building2, value: '2', title: 'Logistics bases', text: 'Huambo for primary processing and Luanda for final processing and distribution.' },
    ],
    steps: [
      {
        n: '01',
        title: 'Own production',
        text: 'Victoria Farm produces at scale and serves as a trial field for seeds, soil correctives and best practices.',
        image: '/servicos/preparacao-solo.jpg',
      },
      {
        n: '02',
        title: 'Support for smallholders',
        text: 'Through Compact Blocks, we provide technical follow-up and purchase the farmers’ harvest.',
        image: '/images/A0040.jpg',
      },
      {
        n: '03',
        title: 'Processing in Huambo',
        text: 'All harvested produce goes to the Huambo logistics base, where it is received, sorted and prepared.',
        image: '/galeria/cebola-colheita.jpg',
      },
      {
        n: '04',
        title: 'Distribution from Luanda',
        text: 'Final processing and delivery to wholesalers and retailers are carried out from our Luanda base.',
        image: '/galeria/cenoura-colheita.jpg',
      },
    ],
  },
};

export default function ConnectedSection() {
  const { lang } = useLanguage();
  const c = copy[lang];
  const { facts, steps } = c;
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-agro-950 text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="grid lg:grid-cols-2 gap-8 items-end mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading leading-tight">
            {c.headingStart}<span className="text-[#00af00]">{c.headingHighlight}</span>{c.headingEnd}
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed">
            {c.subtitle}
          </p>
        </div>

        {/* Key facts */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mb-20">
          {facts.map((f) => (
            <div
              key={f.title}
              className="group bg-white hover:bg-[#F8FAF8] rounded-2xl p-6 sm:p-7 border border-slate-200/90 hover:border-agro-700/45 hover:ring-1 hover:ring-agro-700/15 shadow-[0_12px_28px_-18px_rgba(0,0,0,0.45)] hover:shadow-[0_18px_36px_-14px_rgba(0,0,0,0.6)] transition-[background-color,border-color,box-shadow] duration-200 ease-out flex flex-col"
            >
              <f.icon
                className="w-6 h-6 text-slate-500 group-hover:text-agro-700 transition-colors duration-200"
                strokeWidth={1.75}
              />

              <div className="mt-5 text-3xl sm:text-4xl font-bold font-heading text-slate-900 tracking-tight tabular-nums">
                {f.value}
              </div>
              <h3 className="mt-1.5 font-bold text-slate-900 group-hover:text-agro-800 transition-colors duration-200 leading-snug">
                {f.title}
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {f.text}
              </p>
            </div>
          ))}
        </div>

        {/* Accordion + image */}
        <div className="grid lg:grid-cols-2 gap-12 lg:items-center">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-2">{c.cycleTitle}</h3>
            <p className="text-slate-400 mb-8">{c.cycleSubtitle}</p>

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
          </div>

          {/* Desktop image stack */}
          <div className="hidden lg:block relative aspect-[4/3] rounded-3xl overflow-hidden bg-agro-900 shadow-2xl">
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
