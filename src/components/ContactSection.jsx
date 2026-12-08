import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle, Clock, CheckCircle2 } from 'lucide-react';
import { companyInfo } from '../data/mitagroData';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    tipo: 'Compra de Produtos',
    mensagem: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const getDirectWhatsAppUrl = () => {
    const text = `Olá, Mitagro!\nO meu nome é: ${formData.nome || 'Cliente'}\nTelefone: ${formData.telefone || 'N/A'}\nE-mail: ${formData.email || 'N/A'}\nInteresse: ${formData.tipo}\nMensagem: ${formData.mensagem || 'Gostaria de solicitar informações de fornecimento.'}`;
    return `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contactos" className="py-20 lg:py-28 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header — Editorial Split */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 mb-12 border-b border-slate-200">
          <h2 className="lg:col-span-7 text-3xl sm:text-4xl lg:text-[40px] font-bold text-slate-900 font-heading tracking-[-0.025em] leading-[1.14]">
            Fale com a equipa da <span className="text-agro-700">Mitagro</span>
          </h2>
          <p className="lg:col-span-5 text-slate-600 text-[15px] sm:text-base leading-relaxed lg:border-l lg:border-slate-200 lg:pl-8">
            Estamos prontos para dar resposta às necessidades de fornecimento da sua rede comercial, esclarecer dúvidas agronómicas ou estabelecer novas parcerias de fomento.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left: Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Phone Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-agro-100 text-agro-700 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-900 text-base">Telefones Oficiais</h4>
                <p className="text-xs text-slate-500">Atendimento comercial de Segunda a Sábado</p>
                <div className="pt-1 space-y-1">
                  <a href="tel:+244946633872" className="block text-sm font-semibold text-agro-800 hover:text-agro-600 transition">
                    (+244) 946 633 872
                  </a>
                  <a href="tel:+244933093284" className="block text-sm font-semibold text-agro-800 hover:text-agro-600 transition">
                    (+244) 933 093 284
                  </a>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-agro-100 text-agro-700 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-900 text-base">E-mail Corporativo</h4>
                <p className="text-xs text-slate-500">Propostas formais e apoio institucional</p>
                <div className="pt-1">
                  <a href="mailto:geral@mitagro.ao" className="text-sm font-semibold text-agro-800 hover:text-agro-600 transition">
                    geral@mitagro.ao
                  </a>
                </div>
              </div>
            </div>

            {/* Locations Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-agro-100 text-agro-700 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 text-base">Presença Logística</h4>
                <div className="text-xs text-slate-600 space-y-1">
                  <div><strong>Huambo:</strong> Base de Beneficiamento Primário</div>
                  <div><strong>Luanda:</strong> Base de Distribuição Final</div>
                  <div><strong>Fazenda Victória:</strong> EN 250, Bailundo, Huambo</div>
                </div>
              </div>
            </div>

            {/* WhatsApp Quick Banner */}
            <a
              href={`https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent('Olá, Mitagro! Gostaria de falar com o departamento comercial.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-5 rounded-2xl bg-gradient-to-r from-[#00af00] to-agro-700 text-white shadow-lg hover:shadow-xl transition group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 fill-white text-agro-700" />
                </div>
                <div>
                  <div className="font-bold text-sm">Conversar no WhatsApp</div>
                  <div className="text-xs text-agro-100">Resposta rápida em horário comercial</div>
                </div>
              </div>
              <span className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full group-hover:bg-white group-hover:text-agro-900 transition">
                Abrir Chat
              </span>
            </a>

          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 font-heading mb-2">
                Envie-nos uma Mensagem ou Pedido de Cotação
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-8">
                Preencha os campos abaixo. Responderemos com brevidade.
              </p>

              {submitted ? (
                <div className="p-8 text-center bg-agro-50 rounded-2xl border border-agro-200 space-y-4 animate-fadeIn">
                  <CheckCircle2 className="w-12 h-12 text-agro-600 mx-auto" />
                  <h4 className="text-lg font-bold text-agro-900">Mensagem Estruturada com Sucesso!</h4>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    Obrigado pelo seu contacto. Pode também enviar estes mesmos dados diretamente para o nosso WhatsApp para atendimento imediato.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={getDirectWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-agro-700 text-white px-5 py-2.5 rounded-xl font-semibold text-xs shadow"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Encaminhar pelo WhatsApp</span>
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-200 hover:bg-slate-300 transition"
                    >
                      Novo Envio
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        placeholder="Ex.: João da Silva"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-agro-500 focus:ring-1 focus:ring-agro-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Nº de Telefone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        placeholder="Ex.: (+244) 9xx xxx xxx"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-agro-500 focus:ring-1 focus:ring-agro-500"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Ex.: contacto@empresa.ao"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-agro-500 focus:ring-1 focus:ring-agro-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Assunto / Interesse
                      </label>
                      <select
                        value={formData.tipo}
                        onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-agro-500 focus:ring-1 focus:ring-agro-500 bg-white"
                      >
                        <option value="Compra de Produtos">Compra de Produtos (Supermercado / Retalho)</option>
                        <option value="Serviços Mecanizados">Serviços Agrícolas / Mecanização</option>
                        <option value="Parceria Blocos Compactos">Parceria com os Blocos Compactos</option>
                        <option value="Outro">Outro Assunto</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Mensagem / Detalhes do Pedido
                    </label>
                    <textarea
                      rows={4}
                      value={formData.mensagem}
                      onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                      placeholder="Descreva as quantidades estimadas, localização ou dúvidas..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-agro-500 focus:ring-1 focus:ring-agro-500 resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-agro-700 hover:bg-agro-800 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-md transition active:scale-98"
                    >
                      <Send className="w-4 h-4" />
                      <span>Enviar Mensagem</span>
                    </button>

                    <a
                      href={getDirectWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-md transition active:scale-98"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Enviar pelo WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
