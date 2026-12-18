import React from 'react';
import PageHeader from '../components/PageHeader';
import ContactSection from '../components/ContactSection';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    title: 'Contacte a Mitagro',
    subtitle: 'Estamos disponíveis para responder a pedidos de fornecimento, dúvidas sobre produtos e propostas de parceria agrícola.',
    breadcrumb: 'Contactos',
  },
  en: {
    title: 'Contact Mitagro',
    subtitle: 'We are available to answer supply requests, product enquiries and agricultural partnership proposals.',
    breadcrumb: 'Contact',
  },
};

export default function ContactPage() {
  const { lang } = useLanguage();
  const c = copy[lang];
  return (
    <div>
      <PageHeader
        title={c.title}
        subtitle={c.subtitle}
        breadcrumb={c.breadcrumb}
        bgImage="/servicos/irrigacao-carretel.jpg"
      />
      <ContactSection />
    </div>
  );
}
