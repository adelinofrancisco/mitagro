import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle, CheckCircle2 } from 'lucide-react';
import useLocalizedData from '../i18n/useLocalizedData';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    headingStart: 'Fale com a equipa da ',
    headingHighlight: 'Mitagro',
    subtitle: 'Estamos prontos para dar resposta às necessidades de fornecimento da sua rede comercial, esclarecer dúvidas agronómicas ou estabelecer novas parcerias de fomento.',
    phonesTitle: 'Telefones Oficiais',
    phonesSub: 'Atendimento comercial de Segunda a Sábado',
    emailTitle: 'E-mail Corporativo',
    emailSub: 'Propostas formais e apoio institucional',
    locationsTitle: 'Presença Logística',
    locHuambo: 'Base de Beneficiamento Primário',
    locLuanda: 'Base de Distribuição Final',
    fazendaLabel: 'Fazenda Victória',
    locFazenda: 'EN 250, Bailundo, Huambo',
    waQuickMsg: 'Olá, Mitagro! Gostaria de falar com o departamento comercial.',
    waTitle: 'Conversar no WhatsApp',
    waSub: 'Resposta rápida em horário comercial',
    waOpen: 'Abrir Chat',
    formTitle: 'Envie-nos uma Mensagem ou Pedido de Cotação',
    formSub: 'Preencha os campos abaixo. Responderemos com brevidade.',
    submittedTitle: 'Mensagem Estruturada com Sucesso!',
    submittedText: 'Obrigado pelo seu contacto. Pode também enviar estes mesmos dados diretamente para o nosso WhatsApp para atendimento imediato.',
    forwardWa: 'Encaminhar pelo WhatsApp',
    newMsg: 'Novo Envio',
    nameLabel: 'Nome Completo *',
    namePlaceholder: 'Ex.: João da Silva',
    phoneLabel: 'Nº de Telefone *',
    phonePlaceholder: 'Ex.: (+244) 9xx xxx xxx',
    emailLabel: 'E-mail *',
    emailPlaceholder: 'Ex.: contacto@empresa.ao',
    subjectLabel: 'Assunto / Interesse',
    subjects: [
      { value: 'Compra de Produtos', label: 'Compra de Produtos (Supermercado / Retalho)' },
      { value: 'Serviços Mecanizados', label: 'Serviços Agrícolas / Mecanização' },
      { value: 'Parceria Blocos Compactos', label: 'Parceria com os Blocos Compactos' },
      { value: 'Outro', label: 'Outro Assunto' },
    ],
    messageLabel: 'Mensagem / Detalhes do Pedido',
    messagePlaceholder: 'Descreva as quantidades estimadas, localização ou dúvidas...',
    submitBtn: 'Enviar Mensagem',
    sendWaBtn: 'Enviar pelo WhatsApp',
    waTemplate: (d) =>
      `Olá, Mitagro!\nO meu nome é: ${d.nome || 'Cliente'}\nTelefone: ${d.telefone || 'N/A'}\nE-mail: ${d.email || 'N/A'}\nInteresse: ${d.tipo}\nMensagem: ${d.mensagem || 'Gostaria de solicitar informações de fornecimento.'}`,
  },
  en: {
    headingStart: 'Talk to the ',
    headingHighlight: 'Mitagro team',
    subtitle: 'We are ready to meet your retail chain’s supply needs, answer agronomic questions or establish new development partnerships.',
    phonesTitle: 'Official Phone Numbers',
    phonesSub: 'Commercial support Monday to Saturday',
    emailTitle: 'Corporate Email',
    emailSub: 'Formal proposals and institutional support',
    locationsTitle: 'Logistics Presence',
    locHuambo: 'Primary Processing Base',
    locLuanda: 'Final Distribution Base',
    fazendaLabel: 'Victoria Farm',
    locFazenda: 'EN 250, Bailundo, Huambo',
    waQuickMsg: 'Hello, Mitagro! I would like to speak with the commercial department.',
    waTitle: 'Chat on WhatsApp',
    waSub: 'Fast response during business hours',
    waOpen: 'Open Chat',
    formTitle: 'Send Us a Message or Quote Request',
    formSub: 'Fill in the fields below and we will get back to you promptly.',
    submittedTitle: 'Message Ready!',
    submittedText: 'Thank you for reaching out. You can also send these details directly to our WhatsApp for immediate assistance.',
    forwardWa: 'Forward via WhatsApp',
    newMsg: 'New Message',
    nameLabel: 'Full Name *',
    namePlaceholder: 'e.g. John Smith',
    phoneLabel: 'Phone Number *',
    phonePlaceholder: 'e.g. (+244) 9xx xxx xxx',
    emailLabel: 'Email *',
    emailPlaceholder: 'e.g. contact@company.ao',
    subjectLabel: 'Subject / Interest',
    subjects: [
      { value: 'Product Purchase', label: 'Product Purchase (Supermarket / Retail)' },
      { value: 'Mechanised Services', label: 'Agricultural / Mechanisation Services' },
      { value: 'Compact Blocks Partnership', label: 'Compact Blocks Partnership' },
      { value: 'Other', label: 'Other Subject' },
    ],
    messageLabel: 'Message / Order Details',
    messagePlaceholder: 'Describe estimated quantities, location or questions...',
    submitBtn: 'Send Message',
    sendWaBtn: 'Send via WhatsApp',
    waTemplate: (d) =>
      `Hello, Mitagro!\nMy name is: ${d.nome || 'Customer'}\nPhone: ${d.telefone || 'N/A'}\nEmail: ${d.email || 'N/A'}\nInterest: ${d.tipo}\nMessage: ${d.mensagem || 'I would like to request supply information.'}`,
  },
};

export default function ContactSection() {
  const { lang } = useLanguage();
  const { companyInfo } = useLocalizedData();
  const c = copy[lang];
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    tipo: c.subjects[0].value,
    mensagem: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const getDirectWhatsAppUrl = () => {
    const text = c.waTemplate(formData);
    return `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contactos" className="py-20 lg:py-28 bg-slate-50 relative">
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

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left: Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Phone Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-agro-100 text-agro-700 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-900 text-base">{c.phonesTitle}</h4>
                <p className="text-xs text-slate-500">{c.phonesSub}</p>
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
                <h4 className="font-bold text-slate-900 text-base">{c.emailTitle}</h4>
                <p className="text-xs text-slate-500">{c.emailSub}</p>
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
                <h4 className="font-bold text-slate-900 text-base">{c.locationsTitle}</h4>
                <div className="text-xs text-slate-600 space-y-1">
                  <div><strong>Huambo:</strong> {c.locHuambo}</div>
                  <div><strong>Luanda:</strong> {c.locLuanda}</div>
                  <div><strong>{c.fazendaLabel}:</strong> {c.locFazenda}</div>
                </div>
              </div>
            </div>

            {/* WhatsApp Quick Banner */}
            <a
              href={`https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(c.waQuickMsg)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-5 rounded-2xl bg-gradient-to-r from-[#00af00] to-agro-700 text-white shadow-lg hover:shadow-xl transition group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 fill-white text-agro-700" />
                </div>
                <div>
                  <div className="font-bold text-sm">{c.waTitle}</div>
                  <div className="text-xs text-agro-100">{c.waSub}</div>
                </div>
              </div>
              <span className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full group-hover:bg-white group-hover:text-agro-900 transition">
                {c.waOpen}
              </span>
            </a>

          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 font-heading mb-2">
                {c.formTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-8">
                {c.formSub}
              </p>

              {submitted ? (
                <div className="p-8 text-center bg-agro-50 rounded-2xl border border-agro-200 space-y-4 animate-fadeIn">
                  <CheckCircle2 className="w-12 h-12 text-agro-600 mx-auto" />
                  <h4 className="text-lg font-bold text-agro-900">{c.submittedTitle}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    {c.submittedText}
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={getDirectWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-agro-700 text-white px-5 py-2.5 rounded-xl font-semibold text-xs shadow"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{c.forwardWa}</span>
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-200 hover:bg-slate-300 transition"
                    >
                      {c.newMsg}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        {c.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        placeholder={c.namePlaceholder}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-agro-500 focus:ring-1 focus:ring-agro-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        {c.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        placeholder={c.phonePlaceholder}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-agro-500 focus:ring-1 focus:ring-agro-500"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        {c.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={c.emailPlaceholder}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-agro-500 focus:ring-1 focus:ring-agro-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        {c.subjectLabel}
                      </label>
                      <select
                        value={formData.tipo}
                        onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-agro-500 focus:ring-1 focus:ring-agro-500 bg-white"
                      >
                        {c.subjects.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      {c.messageLabel}
                    </label>
                    <textarea
                      rows={4}
                      value={formData.mensagem}
                      onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                      placeholder={c.messagePlaceholder}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-agro-500 focus:ring-1 focus:ring-agro-500 resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-agro-700 hover:bg-agro-800 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-md transition active:scale-98"
                    >
                      <Send className="w-4 h-4" />
                      <span>{c.submitBtn}</span>
                    </button>

                    <a
                      href={getDirectWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-md transition active:scale-98"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{c.sendWaBtn}</span>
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
