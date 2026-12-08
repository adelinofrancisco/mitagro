import React from 'react';
import PageHeader from '../components/PageHeader';
import ProductsSection from '../components/ProductsSection';
import CtaSplit from '../components/CtaSplit';

export default function ProductsPage() {
  return (
    <div>
      <PageHeader
        title="Catálogo de Produtos Agrícolas"
        subtitle="Hortícolas e frutas colhidos no planalto de Angola com rigor de qualidade e fornecidos às principais redes comerciais."
        breadcrumb="Produtos"
        bgImage="/galeria/cenoura-colheita.jpg"
      />
      <ProductsSection />
      <CtaSplit />
    </div>
  );
}
