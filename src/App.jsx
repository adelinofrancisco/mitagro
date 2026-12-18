import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ProductsPage from './pages/ProductsPage';
import ServicesPage from './pages/ServicesPage';
import PartnersPage from './pages/PartnersPage';
import GalleryPage from './pages/GalleryPage';

import { MessageCircle, Mail } from 'lucide-react';
import { companyInfo } from './data/mitagroData';
import { useLanguage } from './i18n/LanguageContext';

const copy = {
  pt: {
    mailSubject: 'Contacto Comercial — Mitagro',
    emailLabel: 'Enviar E-mail',
    waMessage: 'Olá, Mitagro! Gostaria de falar com o departamento comercial.',
    waLabel: 'Falar no WhatsApp',
  },
  en: {
    mailSubject: 'Commercial Enquiry — Mitagro',
    emailLabel: 'Send Email',
    waMessage: 'Hello, Mitagro! I would like to speak with the commercial department.',
    waLabel: 'Chat on WhatsApp',
  },
};

export default function App() {
  const { lang } = useLanguage();
  const c = copy[lang];
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-agro-600 selection:text-white">
        {/* Automatic scroll to top on every page change */}
        <ScrollToTop />

        {/* Global Navigation Header with dedicated page links */}
        <Navbar />

        {/* Dynamic Page Router */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sobre" element={<AboutPage />} />
            <Route path="/projetos" element={<ProjectsPage />} />
            <Route path="/produtos" element={<ProductsPage />} />
            <Route path="/servicos" element={<ServicesPage />} />
            <Route path="/parceiros" element={<PartnersPage />} />
            <Route path="/galeria" element={<GalleryPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Footer with router links */}
        <Footer />

        {/* Floating Instant Email Button (Left) */}
        <a
          href={`mailto:${companyInfo.email}?subject=${encodeURIComponent(c.mailSubject)}`}
          className="fixed bottom-24 sm:bottom-28 left-6 z-40 bg-[#00af00] hover:bg-[#009600] text-white p-3.5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group border border-white/25"
          aria-label={c.emailLabel}
          title={c.emailLabel}
        >
          <Mail className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-bold text-xs pl-0 group-hover:pl-2">
            {c.emailLabel}
          </span>
        </a>

        {/* Floating Instant WhatsApp Button (Right) */}
        <a
          href={`https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(c.waMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-24 sm:bottom-28 right-6 z-40 bg-[#00af00] hover:bg-[#009600] text-white p-3.5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group border border-white/25"
          aria-label={c.waLabel}
          title={c.waLabel}
        >
          <MessageCircle className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-bold text-xs pl-0 group-hover:pl-2">
            {c.waLabel}
          </span>
        </a>
      </div>
    </BrowserRouter>
  );
}
