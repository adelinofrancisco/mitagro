import React from 'react';
import useLocalizedData from '../i18n/useLocalizedData';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    headingStart: 'Serviços mecanizados & ',
    headingHighlight: 'agronómicos',
    subtitle: 'Na Mitagro, Lda., oferecemos soluções agrícolas completas, garantindo produtividade e sustentabilidade com equipamentos modernos e uma equipa especializada.',
    consultCta: 'Consultar serviço',
    waTemplate: (name) => `Olá, equipa da Mitagro! Gostaria de obter informações e cotação para o serviço de: ${name}.`,
  },
  en: {
    headingStart: 'Mechanised & ',
    headingHighlight: 'agronomic services',
    subtitle: 'At Mitagro, Lda., we offer complete agricultural solutions, ensuring productivity and sustainability with modern equipment and a specialised team.',
    consultCta: 'Enquire about service',
    waTemplate: (name) => `Hello, Mitagro team! I would like information and a quote for the following service: ${name}.`,
  },
};

export default function ServicesSection() {
  const { lang } = useLanguage();
  const { services, companyInfo } = useLocalizedData();
  const c = copy[lang];

  const getServiceWhatsApp = (serviceName) => {
    const text = c.waTemplate(serviceName);
    return `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="servicos" className="py-20 lg:py-28 bg-[#FAFBF9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header — Editorial Split */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 mb-12 border-b border-slate-200">
          <h2 className="lg:col-span-7 text-3xl sm:text-4xl lg:text-[40px] font-bold text-slate-900 font-heading tracking-[-0.025em] leading-[1.14]">
            {c.headingStart}
            <span className="text-agro-700">{c.headingHighlight}</span>
          </h2>
          <p className="lg:col-span-5 text-slate-600 text-[15px] sm:text-base leading-relaxed lg:border-l lg:border-slate-200 lg:pl-8">
            {c.subtitle}
          </p>
        </div>

        {/* 9 Photographic Service Cards (Zero icon grid clutter) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service, idx) => (
            <article
              key={service.id}
              style={{ animationDelay: `${idx * 55}ms` }}
              className="partner-card-enter bg-white rounded-2xl overflow-hidden border border-slate-200/85 hover:border-agro-500/45 hover:-translate-y-1 hover:shadow-[0_18px_38px_-18px_rgba(20,83,45,0.2)] transition-all duration-300 ease-out flex flex-col group"
            >
              {/* Crisp Topic Photography */}
              <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  onError={(e) => {
                    e.target.src = '/images/A0052.jpg';
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-mono font-semibold text-agro-700/80 tracking-wider">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <h3 className="text-lg font-bold text-slate-900 font-heading tracking-[-0.015em] group-hover:text-agro-800 transition-colors mt-1.5">
                    {service.title}
                  </h3>

                  <p className="text-[13.5px] text-slate-600 leading-relaxed mt-2.5">
                    {service.description}
                  </p>
                </div>

                <div className="pt-5 mt-6 border-t border-slate-100">
                  <a
                    href={getServiceWhatsApp(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-bold text-agro-700 hover:text-agro-900 underline decoration-agro-600/30 hover:decoration-agro-700 underline-offset-4 transition-colors"
                  >
                    {c.consultCta}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
