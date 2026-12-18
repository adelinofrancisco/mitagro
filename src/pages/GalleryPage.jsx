import React from 'react';
import PageHeader from '../components/PageHeader';
import GallerySection from '../components/GallerySection';
import CtaSplit from '../components/CtaSplit';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    title: 'Galeria Fotográfica da Operação',
    subtitle: 'Registo visual dos trabalhos de campo, preparação mecanizada, colheita e fomento comunitário no planalto central de Angola.',
    breadcrumb: 'Galeria',
  },
  en: {
    title: 'Operations Photo Gallery',
    subtitle: 'A visual record of field operations, mechanised land preparation, harvesting and community development on Angola’s central plateau.',
    breadcrumb: 'Gallery',
  },
};

export default function GalleryPage() {
  const { lang } = useLanguage();
  const c = copy[lang];
  return (
    <div>
      <PageHeader
        title={c.title}
        subtitle={c.subtitle}
        breadcrumb={c.breadcrumb}
        bgImage="/galeria/limao-colheita.jpg"
      />
      <GallerySection />
      <CtaSplit />
    </div>
  );
}
