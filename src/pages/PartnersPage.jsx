import React from 'react';
import PageHeader from '../components/PageHeader';
import { partners, companyInfo } from '../data/mitagroData';
import { MessageCircle } from 'lucide-react';

export default function PartnersPage() {
  const supermarketClients = partners.filter(p => !['PDAC', 'Carrinho Comércio', 'Acelera Agro'].includes(p.name));
  const institutionalPartners = partners.filter(p => ['PDAC', 'Carrinho Comércio', 'Acelera Agro'].includes(p.name));

  const wa = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent('Olá equipa da Mitagro! Gostaria de falar sobre parceria comercial de fornecimento.')}`;

  return (
    <div>
      <PageHeader
        title="Nossos Parceiros e Clientes"
        subtitle="Construímos relações sólidas com os maiores retalhistas e instituições de fomento agroindustrial em Angola."
        breadcrumb="Parceiros"
        bgImage="/images/A0050.jpg"
      />

      {/* Main Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Section: Supermarket Clients */}
          <div>
            <div className="grid lg:grid-cols-12 gap-6 items-end pb-8 mb-10 border-b border-slate-200">
              <h2 className="lg:col-span-7 text-3xl sm:text-4xl font-bold text-slate-900 font-heading tracking-[-0.02em]">
                Redes comerciais abastecidas pela Mitagro
              </h2>
              <p className="lg:col-span-5 text-slate-600 text-base leading-relaxed lg:border-l lg:border-slate-200 lg:pl-8">
                Garantimos pontualidade, calibração uniforme e frescura nos produtos entregues às maiores superfícies de Angola.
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

          {/* Section: Institutional & Strategic Partners */}
          <div className="pt-8">
            <div className="grid lg:grid-cols-12 gap-6 items-end pb-8 mb-10 border-b border-slate-200">
              <h2 className="lg:col-span-7 text-3xl sm:text-4xl font-bold text-slate-900 font-heading tracking-[-0.02em]">
                Parcerias institucionais e de desenvolvimento
              </h2>
              <p className="lg:col-span-5 text-slate-600 text-base leading-relaxed lg:border-l lg:border-slate-200 lg:pl-8">
                Trabalhamos em conjunto com programas governamentais e líderes da agroindústria para capacitar o campo angolano.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-8">
              {institutionalPartners.map((partner, idx) => (
                <div
                  key={partner.name}
                  style={{ animationDelay: `${idx * 80}ms` }}
                  className="partner-card-enter bg-white p-8 rounded-2xl border border-slate-200/90 hover:border-agro-500/40 hover:-translate-y-1 hover:shadow-[0_16px_34px_-16px_rgba(22,101,52,0.18)] transition-all duration-300 space-y-4 group"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <h3 className="text-xl font-bold text-slate-900 font-heading pt-1">{partner.name}</h3>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{partner.type}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Aliança estratégica orientada para o fortalecimento da produção nacional, assistência técnica e sustentabilidade das comunidades camponesas.
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action Banner */}
          <div className="rounded-3xl bg-agro-900 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
            <div className="space-y-3 text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-extrabold font-heading">
                Quer tornar-se parceiro ou cliente da Mitagro?
              </h3>
              <p className="text-slate-300 text-sm max-w-xl">
                Apresente o seu projeto de retalho ou proposta institucional ao nosso departamento comercial.
              </p>
            </div>

            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-harvest-500 hover:bg-harvest-400 text-agro-950 font-bold px-8 py-4 rounded-full transition shadow-lg shrink-0"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Iniciar Conversação</span>
            </a>
          </div>

        </div>
      </section>
    </div>
  );
}
