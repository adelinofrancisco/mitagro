import React from 'react';
import { Building2, Users, ShieldCheck } from 'lucide-react';
import { companyInfo } from '../data/mitagroData';

export default function AboutSection() {
  return (
    <section id="sobre" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header — Editorial Split */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 mb-14 border-b border-slate-200">
          <h2 className="lg:col-span-7 text-3xl sm:text-4xl lg:text-[40px] font-bold text-slate-900 font-heading tracking-[-0.025em] leading-[1.14]">
            Mais de uma década a fortalecer a{' '}
            <span className="text-agro-700">agricultura nacional</span>
          </h2>
          <p className="lg:col-span-5 text-slate-600 text-[15px] sm:text-base leading-relaxed lg:border-l lg:border-slate-200 lg:pl-8">
            Uma ponte estruturada entre o campo produtivo e as principais redes comerciais do país, combinando tecnologia agrícola com inclusão social.
          </p>
        </div>

        {/* 2-Column Content */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left: Text & Hubs */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-agro-900 font-heading">
              Quem Somos
            </h3>
            <p className="text-slate-700 leading-relaxed text-base">
              {companyInfo.aboutText1}
            </p>
            <p className="text-slate-700 leading-relaxed text-base">
              {companyInfo.aboutText2}
            </p>
          </div>

          {/* Right: Infographic / Image Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
              <img
                src="/sobre-nos.png"
                alt="Sobre a Mitagro"
                className="w-full h-auto object-cover"
                onError={(e) => {
                  e.target.src = "/images/A0042.jpg";
                }}
              />
              <div className="p-6 bg-agro-900 text-white space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-agro-300 uppercase tracking-wider">Compromisso Humano</span>
                  <span className="text-xs bg-agro-800 text-agro-200 px-2 py-0.5 rounded">Angola</span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Conta com <strong className="text-agro-400 font-bold">3.900 postos de trabalho</strong> (<strong className="text-agro-400 font-bold">900 trabalhadores diretos</strong> e <strong className="text-agro-400 font-bold">3.000 eventuais</strong> gerados no campo), beneficiando cerca de <strong className="text-white font-bold">4.050 famílias</strong> no total.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Banner */}
        <div className="rounded-3xl bg-agro-950 text-white p-8 sm:p-10 shadow-xl border border-white/10">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-agro-700/80 flex items-center justify-center text-agro-300 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-white mb-1">Qualidade Garantida</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Processos padronizados de classificação e calibração para a exigência de grandes mercados.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-agro-700/80 flex items-center justify-center text-agro-300 shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-white mb-1">Impacto Comunitário</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Incentivo direto às famílias camponesas através de capacitação, transferência de conhecimento técnico e geração de rendimento local.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-agro-700/80 flex items-center justify-center text-agro-300 shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-white mb-1">Logística de Ponta</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Agilidade e integridade no transporte Huambo–Luanda e em todo o território nacional.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
