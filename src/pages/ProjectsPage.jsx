import React from 'react';
import PageHeader from '../components/PageHeader';
import ProjectsSection from '../components/ProjectsSection';
import CtaSplit from '../components/CtaSplit';

export default function ProjectsPage() {
  return (
    <div>
      <PageHeader
        title="Projetos Estruturantes"
        subtitle="Conheça a Fazenda Victória em Bailundo e o Projeto Pinduka com mais de 510 agricultores no Huambo, Bié e Cuanza Sul."
        breadcrumb="Projetos"
        bgImage="/images/A0046.jpg"
      />
      <ProjectsSection />
      <CtaSplit />
    </div>
  );
}
