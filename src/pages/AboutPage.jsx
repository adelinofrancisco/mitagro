import React from 'react';
import PageHeader from '../components/PageHeader';
import AboutSection from '../components/AboutSection';
import CtaSplit from '../components/CtaSplit';

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        title="Sobre a MITAGRO"
        subtitle="Empresa angolana fundada em 2014, dedicada à produção, compra, beneficiamento e distribuição de produtos agrícolas em grande escala."
        breadcrumb="Sobre nós"
        bgImage="/servicos/irrigacao-aspersao.jpg"
      />
      <AboutSection />
      <CtaSplit />
    </div>
  );
}
