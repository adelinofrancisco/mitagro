import React from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import useLocalizedData from '../i18n/useLocalizedData';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    waMessage: 'Olá! Gostaria de estabelecer uma parceria de fornecimento com a Mitagro.',
    heading: 'Parcerias à medida do seu negócio',
    subtitle: 'Fornecimento regular, qualidade calibrada e uma equipa pronta a apoiar a sua operação.',
    bullets: [
      'Fornecimento regular a retalhistas e grossistas',
      'Produtos selecionados e calibrados',
      'Suporte comercial e técnico completo',
    ],
    cta: 'Fale com a equipa',
    imageAlt: 'Campos da Mitagro',
  },
  en: {
    waMessage: 'Hello! I would like to establish a supply partnership with Mitagro.',
    heading: 'Partnerships tailored to your business',
    subtitle: 'Regular supply, graded quality and a team ready to support your operation.',
    bullets: [
      'Regular supply to retailers and wholesalers',
      'Selected and calibrated produce',
      'Full commercial and technical support',
    ],
    cta: 'Talk to our team',
    imageAlt: 'Mitagro fields',
  },
};

export default function CtaSplit() {
  const { lang } = useLanguage();
  const { companyInfo } = useLocalizedData();
  const c = copy[lang];
  const wa = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(c.waMessage)}`;
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 rounded-3xl overflow-hidden bg-agro-50 border border-agro-100">
          <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900">{c.heading}</h2>
            <p className="text-slate-600 text-lg">{c.subtitle}</p>
            <ul className="space-y-3">
              {c.bullets.map((t) => (
                <li key={t} className="flex items-center gap-3 text-slate-800 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-agro-600 shrink-0" /> {t}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#00af00] hover:bg-[#009600] text-white font-semibold px-7 py-3.5 rounded-full transition">
                <MessageCircle className="w-4 h-4" /> {c.cta}
              </a>
              <a href={`tel:${companyInfo.phone1.replace(/[^+\d]/g, '')}`} className="inline-flex items-center gap-2 border border-agro-700 text-agro-800 hover:bg-agro-700 hover:text-white font-semibold px-7 py-3.5 rounded-full transition">
                <Phone className="w-4 h-4" /> {companyInfo.phone1}
              </a>
            </div>
          </div>
          <div className="relative min-h-[280px] lg:min-h-full">
            <img src="/servicos/irrigacao-carretel.jpg" alt={c.imageAlt} className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
