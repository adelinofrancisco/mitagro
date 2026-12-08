import React from 'react';
import PageHeader from '../components/PageHeader';
import ProjectsSection from '../components/ProjectsSection';
import CtaSplit from '../components/CtaSplit';

export default function ProjectsPage() {
  return (
    <div>
      <PageHeader
        title="Projetos Estruturantes"
        subtitle="Conheça a Fazenda Victória em Bailundo e os Blocos Compactos com mais de 150 agricultores no Huambo e Bié."
        breadcrumb="Projetos"
        bgImage="/galeria/batata-doce-colheita.jpg"
      />
      <ProjectsSection />
      <CtaSplit />
    </div>
  );
}
