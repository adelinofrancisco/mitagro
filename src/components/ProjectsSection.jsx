import React, { useState, useRef, useLayoutEffect, useEffect, useCallback } from 'react';
import useLocalizedData from '../i18n/useLocalizedData';
import { useLanguage } from '../i18n/LanguageContext';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const copy = {
  pt: {
    projectTabs: [
      { id: 'fazenda', index: '01', label: 'Fazenda Victória' },
      { id: 'blocos', index: '02', label: 'Blocos Compactos' },
    ],
    headingStart: 'Projetos que impulsionam o ',
    headingHighlight: 'agronegócio em Angola',
    subtitle: 'Conheça os projetos estratégicos da Mitagro que combinam produção própria com o fomento contínuo das famílias camponesas.',
    tabListAria: 'Selecionar projeto',
    fazendaImageAlt: 'Operação agrícola na Fazenda Victória',
    specLocation: 'Localização',
    specHydro: 'Hidrografia',
    specCorridor: 'Corredor Logístico',
    pillarsTitle: 'Pilares de atuação na fazenda',
    pillarsSubtitle: 'Produção mecanizada em escala aliada à pesquisa agronómica e formação técnica.',
    coverageLabel: 'Cobertura:',
    blocosImageAlt: 'Equipa técnica e agricultores dos Blocos Compactos no campo',
    workflowTitle: 'Como funciona o ciclo fechado',
    workflowSubtitle: 'Quatro etapas integradas desde a entrega de insumos ao escoamento em Luanda.',
    blocosMetrics: [
      { value: '510', label: 'Agricultores cadastrados', detail: 'Modelo em ciclo fechado' },
      { value: '850 ha', label: 'Área bruta integrada', detail: '120 ha de fomento intensivo' },
      { value: '450', label: 'Empregos diretos', detail: 'Mais de 1.700 empregos indiretos' },
      { value: '24.000 t', label: 'Meta de produção', detail: 'Volume anual previsto' },
    ],
  },
  en: {
    projectTabs: [
      { id: 'fazenda', index: '01', label: 'Victoria Farm' },
      { id: 'blocos', index: '02', label: 'Compact Blocks' },
    ],
    headingStart: 'Projects driving ',
    headingHighlight: 'agribusiness in Angola',
    subtitle: 'Discover Mitagro’s strategic projects combining own production with ongoing support for farming families.',
    tabListAria: 'Select project',
    fazendaImageAlt: 'Agricultural operations at Victoria Farm',
    specLocation: 'Location',
    specHydro: 'Hydrography',
    specCorridor: 'Logistics Corridor',
    pillarsTitle: 'Operational pillars on the farm',
    pillarsSubtitle: 'Large-scale mechanised production combined with agronomic research and technical training.',
    coverageLabel: 'Coverage:',
    blocosImageAlt: 'Compact Blocks technical team and farmers in the field',
    workflowTitle: 'How the closed cycle works',
    workflowSubtitle: 'Four integrated stages from input delivery to distribution in Luanda.',
    blocosMetrics: [
      { value: '510', label: 'Registered farmers', detail: 'Closed-cycle model' },
      { value: '850 ha', label: 'Gross integrated area', detail: '120 ha intensive development' },
      { value: '450', label: 'Direct jobs', detail: 'Over 1,700 indirect jobs' },
      { value: '24,000 t', label: 'Production target', detail: 'Projected annual volume' },
    ],
  },
};

export default function ProjectsSection() {
  const { lang } = useLanguage();
  const { fazendaVictoria, blocosCompactos } = useLocalizedData();
  const c = copy[lang];
  const { blocosMetrics } = c;
  const tabParam = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('tab') : null;
  const initialTab = tabParam === 'blocos' || tabParam === 'pinduka' ? 'blocos' : 'fazenda';

  const [activeTab, setActiveTab] = useState(initialTab);
  const [focusedCol, setFocusedCol] = useState(0);

  const tabsRef = useRef(null);
  const btnRefs = useRef({});
  const [bar, setBar] = useState({ left: 0, width: 0, ready: false });

  const measureTab = useCallback((id) => {
    const rail = tabsRef.current;
    const btn = btnRefs.current[id];
    if (!rail || !btn) return null;
    const rr = rail.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    return { left: br.left - rr.left, width: br.width };
  }, []);

  useLayoutEffect(() => {
    const m = measureTab(activeTab);
    if (m) setBar({ ...m, ready: true });
  }, [activeTab, lang, measureTab]);

  useEffect(() => {
    const sync = () => {
      const m = measureTab(activeTab);
      if (m) setBar((prev) => ({ ...prev, ...m }));
    };
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sync) : null;
    if (ro && tabsRef.current) ro.observe(tabsRef.current);
    window.addEventListener('resize', sync);
    document.fonts?.ready?.then(sync);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, [activeTab, measureTab]);

  const handleTabChange = (id) => {
    setActiveTab(id);
    setFocusedCol(0);
  };

  return (
    <section id="projetos" className="py-16 lg:py-24 bg-[#FAFBF9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Header */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 font-heading tracking-[-0.025em] leading-[1.12] max-w-xl">
              {c.headingStart}
              <span className="text-agro-700">{c.headingHighlight}</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8">
            <p className="text-slate-600 text-[15px] sm:text-base leading-relaxed">
              {c.subtitle}
            </p>
          </div>
        </div>

        {/* Clean Minimalist Tab Switcher with Liquid Underline */}
        <div className="border-y border-slate-200/90 mb-14 lg:mb-16">
          <div
            ref={tabsRef}
            role="tablist"
            aria-label={c.tabListAria}
            className="relative flex items-center gap-8 sm:gap-12 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {c.projectTabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => (btnRefs.current[tab.id] = el)}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleTabChange(tab.id)}
                  className="group relative py-4 text-left focus:outline-none shrink-0 flex items-baseline gap-2.5"
                >
                  <span
                    className={`text-xs font-mono font-semibold transition-colors duration-300 ${
                      isSelected ? 'text-agro-700' : 'text-slate-400 group-hover:text-slate-600'
                    }`}
                  >
                    {tab.index}
                  </span>
                  <span
                    className={`text-base sm:text-[17px] font-heading font-bold tracking-[-0.015em] transition-colors duration-300 ${
                      isSelected ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-800'
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 h-[2.5px] bg-agro-700 rounded-full"
              style={{
                left: bar.left,
                width: bar.width,
                opacity: bar.ready ? 1 : 0,
                transition: `left 520ms ${EASE}, width 520ms ${EASE}, opacity 250ms ease`,
              }}
            />
          </div>
        </div>

        {/* ============================================================
            TAB 1: FAZENDA VICTÓRIA (3 Clean Bands: Intro -> Specs -> Pillars)
           ============================================================ */}
        {activeTab === 'fazenda' && (
          <div key="tab-fazenda" className="animate-project-reveal space-y-16">

            {/* Band 1: Asymmetric Intro & Visual */}
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6 space-y-6">
                <img
                  src="/FAZENDA.png"
                  alt={c.projectTabs[0].label}
                  className="h-11 w-auto object-contain"
                />
                <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 font-heading tracking-[-0.02em] leading-[1.18]">
                  {fazendaVictoria.subtitle}
                </h3>
                <p className="text-slate-600 text-base leading-[1.75]">
                  {fazendaVictoria.description}
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden bg-gradient-to-b from-[#F4F7F5] to-white border border-slate-200/80 p-8 sm:p-10 flex items-center justify-center aspect-[4/3] group">
                  <img
                    src="/SobreFVictoria.png"
                    alt={c.fazendaImageAlt}
                    className="max-h-full w-auto object-contain animate-project-media group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    onError={(e) => {
                      e.target.src = '/FAZENDA.png';
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Band 2: Clean Architectural Specs Strip */}
            <dl className="grid md:grid-cols-3 gap-8 py-9 border-y border-slate-200">
              <div className="space-y-1.5">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-agro-700">
                  {c.specLocation}
                </dt>
                <dd className="text-sm sm:text-[15px] font-medium text-slate-800 leading-relaxed">
                  {fazendaVictoria.location}
                </dd>
              </div>
              <div className="space-y-1.5 md:border-l md:border-slate-200 md:pl-8">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-agro-700">
                  {c.specHydro}
                </dt>
                <dd className="text-sm sm:text-[15px] font-medium text-slate-800 leading-relaxed">
                  {fazendaVictoria.borders}
                </dd>
              </div>
              <div className="space-y-1.5 md:border-l md:border-slate-200 md:pl-8">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-agro-700">
                  {c.specCorridor}
                </dt>
                <dd className="text-sm sm:text-[15px] font-medium text-slate-800 leading-relaxed">
                  {fazendaVictoria.logisticsAdvantage}
                </dd>
              </div>
            </dl>

            {/* Band 3: Four Operational Pillars */}
            <div className="space-y-6">
              <div>
                <h4 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading tracking-[-0.015em]">
                  {c.pillarsTitle}
                </h4>
                <p className="text-sm text-slate-500 mt-1">
                  {c.pillarsSubtitle}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-y border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-white">
                {fazendaVictoria.pillars.map((pillar, idx) => {
                  const active = focusedCol === idx;
                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => setFocusedCol(idx)}
                      className={`relative p-6 sm:p-7 transition-colors duration-300 ${
                        active ? 'bg-[#F5F9F6]' : 'bg-white hover:bg-[#F8FAF8]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-0 left-0 right-0 h-[2.5px] bg-agro-700 origin-left transition-transform duration-500 ease-out ${
                          active ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                      <div className="mb-5">
                        <span className={`text-xs font-mono font-bold ${active ? 'text-agro-700' : 'text-slate-400'}`}>
                          0{idx + 1}
                        </span>
                      </div>
                      <h5 className="font-bold text-slate-900 text-base font-heading mb-2">
                        {pillar.title}
                      </h5>
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* ============================================================
            TAB 2: BLOCOS COMPACTOS (3 Clean Bands: Intro -> Metrics -> Workflow)
           ============================================================ */}
        {activeTab === 'blocos' && (
          <div key="tab-blocos" className="animate-project-reveal space-y-16">

            {/* Band 1: Clean Intro + Field Photography (Zero text clutter) */}
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6 space-y-6">
                <img
                  src="/blocos_compactos.png"
                  alt={c.projectTabs[1].label}
                  className="h-11 w-auto object-contain"
                />
                <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 font-heading tracking-[-0.02em] leading-[1.18]">
                  {blocosCompactos.subtitle}
                </h3>
                <p className="text-slate-600 text-base leading-[1.75]">
                  {blocosCompactos.description}
                </p>
                <div className="pt-1 text-sm text-slate-700">
                  <span className="text-slate-400 mr-2">{c.coverageLabel}</span>
                  <strong className="font-semibold text-slate-900">{blocosCompactos.coverage}</strong>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden bg-agro-950 aspect-[4/3] group shadow-[0_20px_50px_-24px_rgba(20,83,45,0.22)]">
                  <img
                    src="/images/A0046.jpg"
                    alt={c.blocosImageAlt}
                    className="w-full h-full object-cover animate-project-media group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>
              </div>
            </div>

            {/* Band 2: Clean Horizontal Metrics Strip (No repetition, generous breathing room) */}
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-9 border-y border-slate-200">
              {blocosMetrics.map((m, idx) => (
                <div
                  key={m.label}
                  className={`space-y-1.5 ${
                    idx > 0 ? 'lg:border-l lg:border-slate-200 lg:pl-8' : ''
                  }`}
                >
                  <dd className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 tracking-tight tabular-nums">
                    {m.value}
                  </dd>
                  <dt className="text-sm font-semibold text-agro-800">{m.label}</dt>
                  <div className="text-xs text-slate-500">{m.detail}</div>
                </div>
              ))}
            </dl>

            {/* Band 3: Interactive 4-Step Closed-Cycle Progression */}
            <div className="space-y-6">
              <div>
                <h4 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading tracking-[-0.015em]">
                  {c.workflowTitle}
                </h4>
                <p className="text-sm text-slate-500 mt-1">
                  {c.workflowSubtitle}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-y border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-white">
                {blocosCompactos.workflow.map((item, idx) => {
                  const active = focusedCol === idx;
                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => setFocusedCol(idx)}
                      onClick={() => setFocusedCol(idx)}
                      className={`relative p-6 sm:p-7 transition-colors duration-300 cursor-pointer ${
                        active ? 'bg-[#F5F9F6]' : 'bg-white hover:bg-[#F8FAF8]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-0 left-0 right-0 h-[2.5px] bg-agro-700 origin-left transition-transform duration-500 ease-out ${
                          active ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                      <div className="mb-5">
                        <span className={`text-xs font-mono font-bold ${active ? 'text-agro-700' : 'text-slate-400'}`}>
                          {item.step}
                        </span>
                      </div>
                      <h5 className="font-bold text-slate-900 text-base font-heading mb-2">
                        {item.title}
                      </h5>
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
