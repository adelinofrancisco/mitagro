import React from 'react';
import PageHeader from '../components/PageHeader';
import ServicesSection from '../components/ServicesSection';
import CtaSplit from '../components/CtaSplit';

export default function ServicesPage() {
  return (
    <div>
      <PageHeader
        title="Serviços Agrícolas Especializados"
        subtitle="Soluções completas de mecanização, análise e correção de solos, sementeira, colheita e sistemas de irrigação."
        breadcrumb="Serviços"
        bgImage="/servicos/preparacao-solo.jpg"
      />
      <ServicesSection />
      <CtaSplit />
    </div>
  );
}
