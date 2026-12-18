import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Pause, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { companyInfo } from '../data/mitagroData';
import { useLanguage } from '../i18n/LanguageContext';

const SLIDE_MS = 6500;
const TRANSITION_DURATION = 950;

const slideImages = {
  mitagro: '/galeria/cebola-colheita.jpg',
  produtos: '/galeria/batata-doce-colheita.jpg',
  fazenda: '/servicos/preparacao-solo.jpg',
  blocos: '/images/A0040.jpg',
};

const copy = {
  pt: {
    contact: 'Contacte-nos',
    mailSubject: 'Contacto Comercial — Mitagro',
    prev: 'Slide anterior',
    next: 'Próximo slide',
    slideLabel: (n, tab) => `Slide ${n}: ${tab}`,
    resume: 'Retomar',
    pause: 'Pausar',
    resumeAria: 'Retomar carrossel',
    pauseAria: 'Pausar carrossel',
    slides: [
      {
        id: 'mitagro',
        tab: 'Mitagro',
        eyebrow: 'Produção e distribuição agrícola',
        title: 'Produção, fomento e escoamento da produção',
        text: 'Produzimos e fomentamos culturas nacionais no planalto do Huambo e Bie, com beneficiamento logístico a Luanda para abastecer retalhistas e grossistas.',
        cta: { label: 'Conheça a Mitagro', target: 'sobre' },
      },
      {
        id: 'produtos',
        tab: 'Produtos',
        eyebrow: 'Hortícolas e frutas',
        title: 'Hortícolas e frutas frescas do campo para o mercado',
        text: 'Repolho, cebola, batata rena, batata-doce, inhame, cenoura, limão, abacate e ananás selecionados com rigor para retalhistas e grossistas em todo o mercado nacional.',
        cta: { label: 'Ver produtos', target: 'produtos' },
      },
      {
        id: 'fazenda',
        tab: 'Fazenda Victória',
        eyebrow: 'Bailundo · Província do Huambo',
        title: 'Fazenda Victória: produção agrícola e parque tecnológico',
        text: 'Cultivo mecanizado em larga escala, campos de experimentação de insumos e capacitação prática no planalto central angolano.',
        cta: { label: 'Conhecer os projetos', target: 'projetos' },
      },
      {
        id: 'blocos',
        tab: 'Blocos Compactos',
        eyebrow: 'Províncias do Huambo e Bié',
        title: 'Blocos Compactos: Fomento à Produção Agrícola',
        text: 'Apoio a produtores rurais no Huambo e Bié com fornecimento de insumos, serviços de mecanização, assistência técnica e compra da produção.',
        cta: { label: 'Conhecer os projetos', target: 'projetos' },
      },
    ],
  },
  en: {
    contact: 'Contact us',
    mailSubject: 'Commercial Enquiry — Mitagro',
    prev: 'Previous slide',
    next: 'Next slide',
    slideLabel: (n, tab) => `Slide ${n}: ${tab}`,
    resume: 'Resume',
    pause: 'Pause',
    resumeAria: 'Resume carousel',
    pauseAria: 'Pause carousel',
    slides: [
      {
        id: 'mitagro',
        tab: 'Mitagro',
        eyebrow: 'Agricultural production and distribution',
        title: 'Production, development and market supply',
        text: 'We grow and support national crops on the Huambo and Bié plateau, with logistics and processing through to Luanda to supply retailers and wholesalers.',
        cta: { label: 'Discover Mitagro', target: 'sobre' },
      },
      {
        id: 'produtos',
        tab: 'Products',
        eyebrow: 'Vegetables and fruit',
        title: 'Fresh vegetables and fruit from the field to the market',
        text: 'Cabbage, onion, rena potato, sweet potato, yam, carrot, lemon, avocado and pineapple, carefully selected for retailers and wholesalers across the national market.',
        cta: { label: 'View products', target: 'produtos' },
      },
      {
        id: 'fazenda',
        tab: 'Victoria Farm',
        eyebrow: 'Bailundo · Huambo Province',
        title: 'Victoria Farm: agricultural production and technology park',
        text: 'Large-scale mechanised farming, input trial fields and hands-on training on Angola’s central plateau.',
        cta: { label: 'Explore our projects', target: 'projetos' },
      },
      {
        id: 'blocos',
        tab: 'Compact Blocks',
        eyebrow: 'Huambo and Bié Provinces',
        title: 'Compact Blocks: Agricultural Production Development',
        text: 'Support for rural producers in Huambo and Bié through input supply, mechanisation services, technical assistance and purchase of the harvest.',
        cta: { label: 'Explore our projects', target: 'projetos' },
      },
    ],
  },
};

export default function Hero({ onNavigate }) {
  const { lang } = useLanguage();
  const c = copy[lang];
  const slides = c.slides.map((s) => ({ ...s, image: slideImages[s.id] }));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [paused, setPaused] = useState(false);
  const transitionTimeoutRef = useRef(null);

  const goTo = (targetIndex) => {
    if (targetIndex === currentIndex || isTransitioning) return;

    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
    }

    setPrevIndex(currentIndex);
    setCurrentIndex(targetIndex);
    setIsTransitioning(true);

    transitionTimeoutRef.current = setTimeout(() => {
      setIsTransitioning(false);
      setPrevIndex(null);
    }, TRANSITION_DURATION);
  };

  const prevSlide = () => {
    const target = (currentIndex - 1 + slides.length) % slides.length;
    goTo(target);
  };

  const nextSlide = () => {
    const target = (currentIndex + 1) % slides.length;
    goTo(target);
  };

  // Auto-advance
  useEffect(() => {
    if (paused || isTransitioning) return;
    const timer = setTimeout(() => {
      goTo((currentIndex + 1) % slides.length);
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [currentIndex, paused, isTransitioning]);

  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  const currentSlide = slides[currentIndex];
  const previousSlide = prevIndex !== null ? slides[prevIndex] : null;

  return (
    <section id="inicio" className="relative bg-agro-950 text-white overflow-hidden select-none" aria-roledescription="carousel">
      {/* Viewport frame: takes full screen height */}
      <div className="relative isolate h-[100svh] min-h-[640px] max-h-[920px] overflow-hidden">

        {/* 1. PREVIOUS SLIDE (Crossfading out softly without any lines) */}
        {previousSlide && (
          <div
            key={`prev-slide-${prevIndex}`}
            className="absolute inset-0 z-10 overflow-hidden animate-slide-exit pointer-events-none"
            aria-hidden="true"
          >
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={previousSlide.image}
                alt=""
                className="w-full h-full object-cover scale-105"
              />
            </div>
            {/* Natural scrim + diminished bottom gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-44 sm:h-52 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/45 to-transparent" />

            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center pt-24 pb-32">
              <div className="max-w-3xl space-y-5">
                <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold font-heading uppercase tracking-[0.01em] leading-[1.08]">{previousSlide.title}</h2>
                <p className="text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed">{previousSlide.text}</p>
              </div>
            </div>
          </div>
        )}

        {/* 2. CURRENT ACTIVE SLIDE (Clear, bright image with continuous video breathing zoom in/out) */}
        <div
          key={`current-slide-${currentIndex}`}
          className={`absolute inset-0 z-20 overflow-hidden ${
            prevIndex !== null ? 'animate-slide-enter' : ''
          }`}
          aria-hidden="false"
        >
          {/* Background image with Continuous Video Breathing Zoom (increases & decreases like 4K camera) */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={currentSlide.image}
              alt=""
              className="w-full h-full object-cover animate-video-breathe"
              style={{
                animationPlayState: paused ? 'paused' : 'running',
              }}
            />
          </div>

          {/* Gradients: balanced left scrim for text + diminished smooth bottom gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-44 sm:h-52 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/45 to-transparent" />

          {/* Staggered Floating Text Content */}
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center pt-24 pb-32">
            <div className="max-w-3xl space-y-6">
              
              {/* Main Headline */}
              <h1
                className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold font-heading uppercase tracking-[0.01em] leading-[1.08] text-white drop-shadow-lg animate-text-rise"
                style={{ animationDelay: '180ms' }}
              >
                {currentSlide.title}
              </h1>

              {/* Description text */}
              <p
                className="text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed font-light drop-shadow animate-text-rise"
                style={{ animationDelay: '320ms' }}
              >
                {currentSlide.text}
              </p>

              {/* Action Buttons */}
              <div
                className="pt-2 flex flex-wrap gap-3 animate-text-rise"
                style={{ animationDelay: '460ms' }}
              >
                <button
                  onClick={() => onNavigate(currentSlide.cta.target)}
                  className="inline-flex items-center gap-2 bg-[#00af00] hover:bg-[#009600] text-white font-semibold px-7 py-3.5 rounded-full shadow-xl shadow-[#00af00]/35 transition hover:scale-105 active:scale-95"
                >
                  {currentSlide.cta.label}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`mailto:${companyInfo.email}?subject=${encodeURIComponent(c.mailSubject)}`}
                  className="inline-flex items-center gap-2 border border-white/70 hover:bg-white hover:text-agro-900 text-white font-semibold px-7 py-3.5 rounded-full backdrop-blur-sm transition hover:scale-105 active:scale-95 shadow-lg"
                >
                  {c.contact}
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Carousel Arrow Controls */}
        <button
          onClick={prevSlide}
          aria-label={c.prev}
          className="hidden md:flex absolute z-30 left-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/35 hover:bg-white/30 backdrop-blur-md items-center justify-center transition border border-white/20 hover:scale-110 active:scale-95 text-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          aria-label={c.next}
          className="hidden md:flex absolute z-30 right-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/35 hover:bg-white/30 backdrop-blur-md items-center justify-center transition border border-white/20 hover:scale-110 active:scale-95 text-white"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* 3. COMPACT BOTTOM CONTROLLERS: DISCREET, SMALL, MINIMALIST, WITH PAUSE BUTTON */}
      <div className="absolute bottom-6 sm:bottom-8 inset-x-0 z-30 pointer-events-auto flex justify-center px-4">
        <div className="w-full max-w-xs sm:max-w-md flex items-center justify-between gap-3 sm:gap-4">
          
          {/* Compact, fine progress lines (only 2px thin, shorter width) */}
          <div className="flex-1 grid grid-cols-4 gap-2 sm:gap-3 items-center">
            {slides.map((s, i) => {
              const isActive = i === currentIndex;
              return (
                <button
                  key={s.id}
                  onClick={() => goTo(i)}
                  aria-label={c.slideLabel(i + 1, s.tab)}
                  className="group py-2 relative cursor-pointer focus:outline-none"
                >
                  {/* Subtle 2px progress track */}
                  <div className="h-[2px] sm:h-[2.5px] rounded-full bg-white/35 group-hover:bg-white/60 overflow-hidden transition-colors">
                    {isActive && (
                      <span
                        key={`progress-${currentIndex}-${paused}`}
                        className="block h-full bg-[#00af00] animate-progress"
                        style={{
                          animationDuration: `${SLIDE_MS}ms`,
                          animationPlayState: paused || isTransitioning ? 'paused' : 'running'
                        }}
                      />
                    )}
                    {i < currentIndex && (
                      <span className="block h-full bg-white/75" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Compact pause/play button (w-8 h-8, subtle and discreet) */}
          <button
            onClick={() => setPaused(!paused)}
            aria-label={paused ? c.resumeAria : c.pauseAria}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-md border border-white/30 hover:border-white/60 flex items-center justify-center text-white transition hover:scale-110 active:scale-95 shadow-md shrink-0"
            title={paused ? c.resume : c.pause}
          >
            {paused ? (
              <Play className="w-3 h-3 fill-white text-white ml-0.5" />
            ) : (
              <Pause className="w-3 h-3 fill-white text-white" />
            )}
          </button>

        </div>
      </div>
    </section>
  );
}
