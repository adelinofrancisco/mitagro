import React from 'react';
import PageHeader from '../components/PageHeader';
import ServicesSection from '../components/ServicesSection';
import CtaSplit from '../components/CtaSplit';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    title: 'Serviços Agrícolas Especializados',
    subtitle: 'Soluções completas de mecanização, análise e correção de solos, sementeira, colheita e sistemas de irrigação.',
    breadcrumb: 'Serviços',
  },
  en: {
    title: 'Specialised Agricultural Services',
    subtitle: 'Complete solutions for mechanisation, soil analysis and correction, seeding, harvesting and irrigation systems.',
    breadcrumb: 'Services',
  },
};

export default function ServicesPage() {
  const { lang } = useLanguage();
  const c = copy[lang];
  return (
    <div>
      <PageHeader
        title={c.title}
        subtitle={c.subtitle}
        breadcrumb={c.breadcrumb}
        bgImage="/servicos/preparacao-solo.jpg"
      />
      <ServicesSection />
      <CtaSplit />
    </div>
  );
}
