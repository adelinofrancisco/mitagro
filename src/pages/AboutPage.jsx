import React from 'react';
import PageHeader from '../components/PageHeader';
import AboutSection from '../components/AboutSection';
import CtaSplit from '../components/CtaSplit';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    title: 'Sobre a MITAGRO',
    subtitle: 'Empresa angolana fundada em 2014, dedicada à produção, compra, beneficiamento e distribuição de produtos agrícolas em grande escala.',
    breadcrumb: 'Sobre nós',
  },
  en: {
    title: 'About MITAGRO',
    subtitle: 'Angolan company founded in 2014, dedicated to the large-scale production, purchase, processing and distribution of agricultural products.',
    breadcrumb: 'About us',
  },
};

export default function AboutPage() {
  const { lang } = useLanguage();
  const c = copy[lang];
  return (
    <div>
      <PageHeader
        title={c.title}
        subtitle={c.subtitle}
        breadcrumb={c.breadcrumb}
        bgImage="/servicos/irrigacao-aspersao.jpg"
      />
      <AboutSection />
      <CtaSplit />
    </div>
  );
}
