import React from 'react';
import useLocalizedData from '../i18n/useLocalizedData';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    heading: 'Fornecemos para as principais redes de supermercados de Angola',
    subtitle: 'Entrega direta a grossistas e retalhistas.',
  },
  en: {
    heading: 'We supply Angola’s leading supermarket chains',
    subtitle: 'Direct delivery to wholesalers and retailers.',
  },
};

export default function PartnersSection() {
  const { lang } = useLanguage();
  const { partners } = useLocalizedData();
  const c = copy[lang];
  const supermarketClients = partners.filter(p => !['PDAC', 'Carrinho Comércio', 'Acelera Agro'].includes(p.name));

  return (
    <section className="py-16 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Supermarket Clients */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-heading tracking-[-0.02em] max-w-xl">
              {c.heading}
            </h3>
            <p className="text-sm text-slate-500 max-w-sm">
              {c.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 items-center">
            {supermarketClients.map((client, idx) => (
              <div
                key={client.name}
                style={{ animationDelay: `${idx * 55}ms` }}
                className="partner-card-enter relative overflow-hidden bg-white p-3 rounded-2xl border border-slate-200/80 hover:border-agro-500/50 hover:-translate-y-1 hover:shadow-[0_12px_26px_-14px_rgba(22,101,52,0.22)] transition-all duration-300 ease-out flex flex-col items-center justify-center h-24 group"
                title={client.name}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-agro-500 via-agro-600 to-harvest-400 scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <div
                  className="partner-logo-float flex items-center justify-center w-full h-12"
                  style={{ animationDelay: `${idx * 380}ms` }}
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="max-h-12 max-w-[85%] object-contain drop-shadow-[0_1px_2px_rgba(15,23,42,0.08)] group-hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.nextSibling.style.display = 'block';
                    }}
                  />
                </div>
                <span className="hidden text-[11px] font-bold text-slate-800 text-center">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
