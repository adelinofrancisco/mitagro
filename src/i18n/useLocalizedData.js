import { useMemo } from 'react';
import { useLanguage } from './LanguageContext';
import {
  companyInfo,
  fazendaVictoria,
  blocosCompactos,
  products,
  services,
  partners,
  galleryImages,
} from '../data/mitagroData';
import {
  companyInfoEn,
  fazendaVictoriaEn,
  blocosCompactosEn,
  categoryLabelsEn,
  productsEn,
  servicesEn,
  partnerTypesEn,
  galleryEn,
} from '../data/mitagroData.en';

const base = {
  companyInfo,
  fazendaVictoria,
  blocosCompactos,
  products: products.map((p) => ({ ...p, categoryLabel: p.category })),
  services,
  partners,
  galleryImages,
};

function buildEnglish() {
  return {
    companyInfo: { ...companyInfo, ...companyInfoEn },
    fazendaVictoria: {
      ...fazendaVictoria,
      ...fazendaVictoriaEn,
      pillars: fazendaVictoria.pillars.map((p, i) => ({ ...p, ...fazendaVictoriaEn.pillars[i] })),
    },
    blocosCompactos: {
      ...blocosCompactos,
      ...blocosCompactosEn,
      highlights: blocosCompactos.highlights.map((h, i) => ({ ...h, ...blocosCompactosEn.highlights[i] })),
      workflow: blocosCompactos.workflow.map((w, i) => ({ ...w, ...blocosCompactosEn.workflow[i] })),
    },
    products: products.map((p) => ({
      ...p,
      ...(productsEn[p.id] || {}),
      categoryLabel: categoryLabelsEn[p.category] || p.category,
    })),
    services: services.map((s) => ({ ...s, ...(servicesEn[s.id] || {}) })),
    partners: partners.map((p) => ({ ...p, type: partnerTypesEn[p.name] || p.type })),
    galleryImages: galleryImages.map((g) => ({ ...g, ...(galleryEn[g.url] || {}) })),
  };
}

const english = buildEnglish();

/** Returns the site content (company info, products, services...) in the active language. */
export default function useLocalizedData() {
  const { lang } = useLanguage();
  return useMemo(() => (lang === 'en' ? english : base), [lang]);
}
