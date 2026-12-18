import React from 'react';
import PageHeader from '../components/PageHeader';
import useLocalizedData from '../i18n/useLocalizedData';
import { useLanguage } from '../i18n/LanguageContext';
import { MessageCircle } from 'lucide-react';

const copy = {
  pt: {
    waMessage: 'Olá, equipa da Mitagro! Gostaria de falar sobre parceria comercial de fornecimento.',
    title: 'Os Nossos Parceiros e Clientes',
    subtitle: 'Construímos relações sólidas com os maiores retalhistas e grossistas em Angola.',
    breadcrumb: 'Parceiros',
    heading: 'Redes comerciais abastecidas pela Mitagro',
    intro: 'Garantimos pontualidade, calibração uniforme e frescura nos produtos entregues às maiores superfícies de Angola.',
    ctaTitle: 'Quer tornar-se parceiro ou cliente da Mitagro?',
    ctaSub: 'Apresente o seu projeto de retalho ou proposta institucional ao nosso departamento comercial.',
    ctaBtn: 'Iniciar Conversação',
  },
  en: {
    waMessage: 'Hello, Mitagro team! I would like to discuss a commercial supply partnership.',
    title: 'Our Partners and Clients',
    subtitle: 'We build strong relationships with the largest retailers and wholesalers in Angola.',
    breadcrumb: 'Partners',
    heading: 'Retail chains supplied by Mitagro',
    intro: 'We guarantee punctuality, uniform grading and freshness in the produce delivered to Angola’s largest supermarkets.',
    ctaTitle: 'Want to become a Mitagro partner or client?',
    ctaSub: 'Present your retail project or institutional proposal to our commercial department.',
    ctaBtn: 'Start Conversation',
  },
};

export default function PartnersPage() {
  const { lang } = useLanguage();
  const { partners, companyInfo } = useLocalizedData();
  const c = copy[lang];
  const supermarketClients = partners.filter(p => !['PDAC', 'Carrinho Comércio', 'Acelera Agro'].includes(p.name));

  const wa = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(c.waMessage)}`;

  return (
    <div>
      <PageHeader
        title={c.title}
        subtitle={c.subtitle}
        breadcrumb={c.breadcrumb}
        bgImage="/servicos/colheita.jpg"
      />

      {/* Main Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Section: Supermarket Clients */}
          <div>
            <div className="grid lg:grid-cols-12 gap-6 items-end pb-8 mb-10 border-b border-slate-200">
              <h2 className="lg:col-span-7 text-3xl sm:text-4xl font-bold text-slate-900 font-heading tracking-[-0.02em]">
                {c.heading}
              </h2>
              <p className="lg:col-span-5 text-slate-600 text-base leading-relaxed lg:border-l lg:border-slate-200 lg:pl-8">
                {c.intro}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {supermarketClients.map((client, idx) => (
                <div
                  key={client.name}
                  style={{ animationDelay: `${idx * 65}ms` }}
                  className="partner-card-enter relative overflow-hidden bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-agro-500/50 hover:-translate-y-1.5 hover:shadow-[0_16px_34px_-16px_rgba(22,101,52,0.22)] transition-all duration-300 ease-out flex flex-col items-center justify-center h-36 group"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-agro-500 via-agro-600 to-harvest-400 scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <div
                    className="partner-logo-float flex items-center justify-center h-16 w-full"
                    style={{ animationDelay: `${idx * 380}ms` }}
                  >
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="max-h-14 max-w-[85%] object-contain drop-shadow-[0_1px_2px_rgba(15,23,42,0.08)] group-hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.nextSibling.style.display = 'block';
                      }}
                    />
                  </div>
                  <span className="hidden text-sm font-bold text-slate-800 text-center">
                    {client.name}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400 mt-2 group-hover:text-agro-700 transition-colors duration-300">
                    {client.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action Banner */}
          <div className="rounded-3xl bg-agro-900 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
            <div className="space-y-3 text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-extrabold font-heading">
                {c.ctaTitle}
              </h3>
              <p className="text-slate-300 text-sm max-w-xl">
                {c.ctaSub}
              </p>
            </div>

            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#00af00] hover:bg-[#009600] text-white font-semibold px-8 py-4 rounded-full transition shadow-lg shrink-0"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{c.ctaBtn}</span>
            </a>
          </div>

        </div>
      </section>
    </div>
  );
}
