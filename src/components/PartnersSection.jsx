import React from 'react';
import { partners } from '../data/mitagroData';

export default function PartnersSection() {
  const supermarketClients = partners.filter(p => !['PDAC', 'Carrinho Comércio', 'Acelera Agro'].includes(p.name));
  const institutionalPartners = partners.filter(p => ['PDAC', 'Carrinho Comércio', 'Acelera Agro'].includes(p.name));

  return (
    <section className="py-16 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Supermarket Clients */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-heading tracking-[-0.02em] max-w-xl">
              Fornecemos para as principais redes de supermercados de Angola
            </h3>
            <p className="text-sm text-slate-500 max-w-sm">
              Entrega direta a retalhistas, hipermercados e cadeias alimentares de alcance nacional.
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

        {/* Institutional & Strategic Partners */}
        <div className="pt-8 border-t border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h4 className="text-base font-bold text-slate-800 font-heading">
              Parcerias Estratégicas & Fomento
            </h4>
            <span className="text-xs text-slate-500">Programas de desenvolvimento e inovação agrícola</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12">
            {institutionalPartners.map((partner, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-200 hover:border-harvest-400 transition"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-10 w-auto object-contain"
                />
                <div>
                  <div className="text-xs font-bold text-slate-900">{partner.name}</div>
                  <div className="text-[10px] text-slate-500">{partner.type}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
