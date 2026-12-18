import React, { useState } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import useLocalizedData from '../i18n/useLocalizedData';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    headingStart: 'A nossa galeria de ',
    headingHighlight: 'operações no campo',
    subtitle: 'Acompanhe o dia a dia da colheita, da maquinaria em ação e do impacto comunitário nas terras férteis de Angola.',
    closeAria: 'Fechar',
    prevAria: 'Anterior',
    nextAria: 'Próxima',
    counter: (i, total) => `${i} de ${total}`,
  },
  en: {
    headingStart: 'Our gallery of ',
    headingHighlight: 'field operations',
    subtitle: 'Follow daily harvests, machinery in action and community impact across the fertile lands of Angola.',
    closeAria: 'Close',
    prevAria: 'Previous',
    nextAria: 'Next',
    counter: (i, total) => `${i} of ${total}`,
  },
};

export default function GallerySection() {
  const { lang } = useLanguage();
  const { galleryImages } = useLocalizedData();
  const c = copy[lang];
  const [selectedIdx, setSelectedIdx] = useState(null);

  const openLightbox = (index) => {
    setSelectedIdx(index);
  };

  const closeLightbox = () => {
    setSelectedIdx(null);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <section id="galeria" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header — Editorial Split */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 mb-12 border-b border-slate-200">
          <h2 className="lg:col-span-7 text-3xl sm:text-4xl lg:text-[40px] font-bold text-slate-900 font-heading tracking-[-0.025em] leading-[1.14]">
            {c.headingStart}<span className="text-agro-700">{c.headingHighlight}</span>
          </h2>
          <p className="lg:col-span-5 text-slate-600 text-[15px] sm:text-base leading-relaxed lg:border-l lg:border-slate-200 lg:pl-8">
            {c.subtitle}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              onClick={() => openLightbox(idx)}
              className="relative group rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                <span className="text-xs font-bold font-heading line-clamp-1">{img.title}</span>
                <span className="text-[10px] text-slate-300 line-clamp-1">{img.desc}</span>
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <Maximize2 className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedIdx !== null && (
          <div 
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
              aria-label={c.closeAria}
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition"
              aria-label={c.prevAria}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div 
              onClick={(e) => e.stopPropagation()} 
              className="max-w-4xl max-h-[85vh] flex flex-col items-center"
            >
              <img
                src={galleryImages[selectedIdx].url}
                alt={galleryImages[selectedIdx].title}
                className="max-h-[75vh] w-auto object-contain rounded-xl shadow-2xl"
              />
              <div className="text-center mt-4 text-white">
                <h4 className="text-lg font-bold font-heading">{galleryImages[selectedIdx].title}</h4>
                <p className="text-xs text-slate-300 mt-1">{galleryImages[selectedIdx].desc}</p>
                <div className="text-[11px] text-slate-400 mt-2">
                  {c.counter(selectedIdx + 1, galleryImages.length)}
                </div>
              </div>
            </div>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition"
              aria-label={c.nextAria}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
