import React from 'react';
import PageHeader from '../components/PageHeader';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        title="Contacte a Mitagro"
        subtitle="Estamos disponíveis para responder a pedidos de fornecimento, dúvidas sobre produtos e propostas de parceria agrícola."
        breadcrumb="Contactos"
        bgImage="/images/A0054.jpg"
      />
      <ContactSection />
    </div>
  );
}
