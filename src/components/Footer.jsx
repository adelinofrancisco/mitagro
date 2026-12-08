import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ChevronDown, MessageCircle } from 'lucide-react';
import { companyInfo } from '../data/mitagroData';

function FacebookIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12Z" />
    </svg>
  );
}

const columns = [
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
      { label: companyInfo.phone1, href: `tel:${companyInfo.phone1.replace(/[^+\d]/g, '')}`, icon: Phone },
      { label: companyInfo.email, href: `mailto:${companyInfo.email}`, icon: Mail },
      { label: 'Bases no Huambo e em Luanda, Angola', icon: MapPin },
    ],
  },
];

export default function Footer() {
  const [open, setOpen] = useState(null);

  return (
    <footer className="bg-agro-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-sm font-semibold text-white max-w-xs leading-relaxed">{companyInfo.slogan}.</p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Empresa angolana fundada em {companyInfo.founded}, dedicada à compra, fomento e distribuição de produtos agrícolas nacionais.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${companyInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#00af00] hover:bg-[#009600] text-white text-sm font-semibold px-4 py-2.5 rounded-full transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Oficial</span>
              </a>
              <a
                href={companyInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook da Mitagro"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-4 py-2.5 rounded-full border border-white/15 transition"
              >
                <FacebookIcon className="w-4 h-4" />
                <span>Facebook</span>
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
          <span>© {new Date().getFullYear()} MITAGRO, Lda. Todos os direitos reservados.</span>
          <span>Empresa de direito e capital 100% angolano · Desde {companyInfo.founded}</span>
        </div>
      </div>
    </footer>
  );
}
