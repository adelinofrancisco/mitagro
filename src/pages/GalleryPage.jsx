import React from 'react';
import PageHeader from '../components/PageHeader';
import GallerySection from '../components/GallerySection';
import CtaSplit from '../components/CtaSplit';

export default function GalleryPage() {
  return (
    <div>
      <PageHeader
        title="Galeria Fotográfica da Operação"
        subtitle="Registo visual dos trabalhos de campo, preparação mecanizada, colheita e fomento comunitário no planalto central de Angola."
        breadcrumb="Galeria"
        bgImage="/galeria/limao-colheita.jpg"
      />
      <GallerySection />
      <CtaSplit />
    </div>
  );
}
