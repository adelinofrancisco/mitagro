import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ChevronDown, MessageCircle } from 'lucide-react';
import { companyInfo } from '../data/mitagroData';

const columns = [
  {
    title: 'A empresa',
    links: [
      { label: 'Sobre nós', path: '/sobre' },
      { label: 'Projetos', path: '/projetos' },
      { label: 'Parceiros', path: '/parceiros' },
      { label: 'Galeria', path: '/galeria' },
    ],
  },
  {
    title: 'Produtos & Serviços',
    links: [
      { label: 'Hortícolas, cereais e frutas', path: '/produtos' },
      { label: 'Mecanização agrícola', path: '/servicos' },
      { label: 'Sistemas de Irrigação', path: '/servicos' },
    ],
  },
  {
    title: 'Contactos',
    links: [
      { label: 'Fale connosco', path: '/contactos' },
      { label: 'Pedido de cotação', path: '/contactos' },
      { label: 'Bases no Huambo & Luanda', path: '/contactos' },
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
            <Link to="/" className="inline-flex items-center gap-3">
              <img src="/logo/mitagro.png" alt="Mitagro" className="h-10 w-auto bg-white rounded-lg p-1.5" />
            </Link>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">{companyInfo.slogan}.</p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Empresa angolana fundada em {companyInfo.founded}, líder na compra, fomento e distribuição de produtos agrícolas nacionais.
            </p>
            <div className="pt-1">
              <a
                href={`https://wa.me/${companyInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-agro-600 hover:bg-agro-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Oficial</span>
              </a>
            </div>
          </div>

          {/* Link columns (accordion on mobile) */}
          <div className="lg:col-span-8 grid lg:grid-cols-4 gap-x-8">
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
                  {c.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.path} className="text-sm text-slate-400 hover:text-white transition text-left block">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="py-4 lg:py-0 space-y-3 text-sm">
              <div className="font-bold text-white lg:mb-4">Atendimento</div>
              <a href={`tel:${companyInfo.phone1.replace(/[^+\d]/g, '')}`} className="flex items-center gap-2 text-slate-400 hover:text-white transition">
                <Phone className="w-4 h-4 text-agro-400 shrink-0" />
                <span>{companyInfo.phone1}</span>
              </a>
              <a href={`tel:${companyInfo.phone2.replace(/[^+\d]/g, '')}`} className="flex items-center gap-2 text-slate-400 hover:text-white transition">
                <Phone className="w-4 h-4 text-agro-400 shrink-0" />
                <span>{companyInfo.phone2}</span>
              </a>
              <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-2 text-slate-400 hover:text-white transition">
                <Mail className="w-4 h-4 text-agro-400 shrink-0" />
                <span>{companyInfo.email}</span>
              </a>
              <div className="flex items-start gap-2 text-slate-400 pt-1">
                <MapPin className="w-4 h-4 text-agro-400 shrink-0 mt-0.5" />
                <span>Bases no Huambo e em Luanda, Angola</span>
              </div>
            </div>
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
