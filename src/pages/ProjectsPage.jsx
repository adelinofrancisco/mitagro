import React from 'react';
import PageHeader from '../components/PageHeader';
import ProjectsSection from '../components/ProjectsSection';
import CtaSplit from '../components/CtaSplit';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    title: 'Projetos Estruturantes',
    subtitle: 'Conheça a Fazenda Victória em Bailundo e os Blocos Compactos com mais de 150 agricultores no Huambo e Bié.',
    breadcrumb: 'Projetos',
  },
  en: {
    title: 'Flagship Projects',
    subtitle: 'Discover Fazenda Victória in Bailundo and Blocos Compactos with over 150 farmers in Huambo and Bié.',
    breadcrumb: 'Projects',
  },
};

export default function ProjectsPage() {
  const { lang } = useLanguage();
  const c = copy[lang];
  return (
    <div>
      <PageHeader
        title={c.title}
        subtitle={c.subtitle}
        breadcrumb={c.breadcrumb}
        bgImage="/galeria/batata-doce-colheita.jpg"
      />
      <ProjectsSection />
      <CtaSplit />
    </div>
  );
}
