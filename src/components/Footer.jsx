import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ChevronDown, MessageCircle } from 'lucide-react';
import useLocalizedData from '../i18n/useLocalizedData';
import { useLanguage } from '../i18n/LanguageContext';

function FacebookIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12Z" />
    </svg>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

const copy = {
  pt: {
    companyDesc: (founded) => `Empresa angolana fundada em ${founded}, dedicada à compra, fomento e distribuição de produtos agrícolas nacionais.`,
    whatsappLabel: 'WhatsApp Oficial',
    fbAria: 'Facebook da Mitagro',
    igAria: 'Instagram da Mitagro',
    liAria: 'LinkedIn da Mitagro',
    rights: (year) => `© ${year} MITAGRO, Lda. Todos os direitos reservados.`,
    angolanSince: (founded) => `Empresa de direito e capital 100% angolano · Desde ${founded}`,
    columns: (info) => [
      {
        title: 'A empresa',
        items: [
          { label: 'Sobre nós', to: '/sobre' },
          { label: 'Projetos', to: '/projetos' },
          { label: 'Parceiros', to: '/parceiros' },
          { label: 'Galeria', to: '/galeria' },
        ],
      },
      {
        title: 'Produtos',
        items: [
          { label: 'Hortícolas e frutas', to: '/produtos' },
        ],
      },
      {
        title: 'Contactos',
        items: [
          { label: info.phone1, href: `tel:${info.phone1.replace(/[^+\d]/g, '')}`, icon: Phone },
          { label: info.email, href: `mailto:${info.email}`, icon: Mail },
          { label: 'Bases no Huambo e em Luanda, Angola', icon: MapPin },
        ],
      },
    ],
  },
  en: {
    companyDesc: (founded) => `Angolan company founded in ${founded}, dedicated to the purchase, development and distribution of national agricultural products.`,
    whatsappLabel: 'Official WhatsApp',
    fbAria: 'Mitagro on Facebook',
    igAria: 'Mitagro on Instagram',
    liAria: 'Mitagro on LinkedIn',
    rights: (year) => `© ${year} MITAGRO, Lda. All rights reserved.`,
    angolanSince: (founded) => `100% Angolan-owned company · Since ${founded}`,
    columns: (info) => [
      {
        title: 'Company',
        items: [
          { label: 'About us', to: '/sobre' },
          { label: 'Projects', to: '/projetos' },
          { label: 'Partners', to: '/parceiros' },
          { label: 'Gallery', to: '/galeria' },
        ],
      },
      {
        title: 'Products',
        items: [
          { label: 'Vegetables & fruit', to: '/produtos' },
        ],
      },
      {
        title: 'Contact',
        items: [
          { label: info.phone1, href: `tel:${info.phone1.replace(/[^+\d]/g, '')}`, icon: Phone },
          { label: info.email, href: `mailto:${info.email}`, icon: Mail },
          { label: 'Bases in Huambo and Luanda, Angola', icon: MapPin },
        ],
      },
    ],
  },
};

export default function Footer() {
  const { lang } = useLanguage();
  const { companyInfo } = useLocalizedData();
  const c = copy[lang];
  const columns = c.columns(companyInfo);
  const [open, setOpen] = useState(null);

  return (
    <footer className="bg-agro-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-sm font-semibold text-white max-w-xs leading-relaxed">{companyInfo.slogan}.</p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {c.companyDesc(companyInfo.founded)}
            </p>
            <div className="pt-1 grid grid-cols-2 gap-2.5 max-w-sm">
              <a
                href={`https://wa.me/${companyInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#00af00] hover:bg-[#009600] text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2.5 rounded-full border border-transparent whitespace-nowrap transition"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{c.whatsappLabel}</span>
              </a>
              <a
                href={companyInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={c.fbAria}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2.5 rounded-full border border-white/15 whitespace-nowrap transition"
              >
                <FacebookIcon className="w-4 h-4 shrink-0" />
                <span>Facebook</span>
              </a>
              <a
                href={companyInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={c.igAria}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2.5 rounded-full border border-white/15 whitespace-nowrap transition"
              >
                <InstagramIcon className="w-4 h-4 shrink-0" />
                <span>Instagram</span>
              </a>
              <a
                href={companyInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={c.liAria}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2.5 rounded-full border border-white/15 whitespace-nowrap transition"
              >
                <LinkedinIcon className="w-4 h-4 shrink-0" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Link columns (accordion on mobile) */}
          <div className="lg:col-span-8 grid lg:grid-cols-3 gap-x-8">
            {columns.map((c, i) => (
              <div key={c.title} className="border-b border-white/10 lg:border-0">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between py-4 lg:py-0 lg:mb-4 lg:cursor-default"
                  aria-expanded={open === i}
                >
                  <span className="text-sm font-bold text-white">{c.title}</span>
                  <ChevronDown className={`w-4 h-4 lg:hidden transition ${open === i ? 'rotate-180' : ''}`} />
                </button>
                <ul className={`space-y-2.5 pb-4 lg:pb-0 ${open === i ? 'block' : 'hidden'} lg:block`}>
                  {c.items.map((item) => {
                    const Icon = item.icon;
                    const content = Icon ? (
                      <>
                        <Icon className="w-4 h-4 text-agro-400 shrink-0 mt-0.5" />
                        <span>{item.label}</span>
                      </>
                    ) : (
                      item.label
                    );
                    const baseClass = Icon
                      ? 'flex items-start gap-2 text-sm text-slate-400'
                      : 'text-sm text-slate-400 text-left block';

                    return (
                      <li key={item.label}>
                        {item.to ? (
                          <Link to={item.to} className={`${baseClass} hover:text-white transition`}>
                            {content}
                          </Link>
                        ) : item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className={`${baseClass} hover:text-white transition`}
                          >
                            {content}
                          </a>
                        ) : (
                          <div className={baseClass}>{content}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span>{c.rights(new Date().getFullYear())}</span>
          <span>{c.angolanSince(companyInfo.founded)}</span>
        </div>
      </div>
    </footer>
  );
}
