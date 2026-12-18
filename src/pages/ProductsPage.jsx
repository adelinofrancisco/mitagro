import React from 'react';
import PageHeader from '../components/PageHeader';
import ProductsSection from '../components/ProductsSection';
import CtaSplit from '../components/CtaSplit';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    title: 'Catálogo de Produtos',
    subtitle: 'Hortícolas e frutas colhidos no planalto de Angola com rigor de qualidade e fornecidos às principais redes comerciais.',
    breadcrumb: 'Produtos',
  },
  en: {
    title: 'Product Catalogue',
    subtitle: 'Vegetables and fruit harvested on the Angolan plateau to strict quality standards and supplied to leading retail chains.',
    breadcrumb: 'Products',
  },
};

export default function ProductsPage() {
  const { lang } = useLanguage();
  const c = copy[lang];
  return (
    <div>
      <PageHeader
        title={c.title}
        subtitle={c.subtitle}
        breadcrumb={c.breadcrumb}
        bgImage="/galeria/cenoura-colheita.jpg"
      />
      <ProductsSection />
      <CtaSplit />
    </div>
  );
}
