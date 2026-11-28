import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle, ChevronRight, Layers, ArrowLeft } from 'lucide-react';
import { companyInfo, products, services, partners } from '../data/mitagroData';

export default function OriginalReplicaView({ onReturnToRemodeled }) {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="bg-slate-100 min-h-screen font-sans text-slate-800">
      
      {/* Notice Banner */}
      <div className="bg-amber-600 text-white text-xs px-4 py-2 flex items-center justify-between sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4" />
          <span>
            <strong>Modo Réplica Fiel:</strong> Reprodução visual dos textos e arquitetura originais do site atual (mitagro.ao).
          </span>
        </div>
        <button
          onClick={onReturnToRemodeled}
          className="bg-white text-amber-700 px-3 py-1 rounded-md font-bold text-xs hover:bg-amber-50 transition shadow-sm"
        >
          Voltar à Remodelação Moderna ➜
        </button>
      </div>

      {/* Original Header Style (Bootstrap 5 replication) */}
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo/mitagro.png" alt="Mitagro" className="h-9 w-auto" />
            <span className="text-xl font-bold tracking-tight text-slate-800">MITAGRO</span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm font-semibold uppercase text-slate-600">
            <button 
              onClick={() => setActiveTab('home')}
              className={`hover:text-green-700 transition ${activeTab === 'home' ? 'text-green-700 font-bold' : ''}`}
            >
              Início
            </button>
            <button 
              onClick={() => setActiveTab('fazenda')}
              className={`hover:text-green-700 transition ${activeTab === 'fazenda' ? 'text-green-700 font-bold' : ''}`}
            >
              Fazenda Victória
            </button>
            <button 
              onClick={() => setActiveTab('pinduka')}
              className={`hover:text-green-700 transition ${activeTab === 'pinduka' ? 'text-green-700 font-bold' : ''}`}
            >
              Projecto Pinduka
            </button>
            <button 
              onClick={() => setActiveTab('produtos')}
              className={`hover:text-green-700 transition ${activeTab === 'produtos' ? 'text-green-700 font-bold' : ''}`}
            >
              Produtos
            </button>
            <button 
              onClick={() => setActiveTab('servicos')}
              className={`hover:text-green-700 transition ${activeTab === 'servicos' ? 'text-green-700 font-bold' : ''}`}
            >
              Serviços
            </button>
            <button 
              onClick={() => setActiveTab('contactos')}
              className={`hover:text-green-700 transition ${activeTab === 'contactos' ? 'text-green-700 font-bold' : ''}`}
            >
              Contactos
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area Based on Active Tab */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-12">
        
        {/* TAB: HOME */}
        {activeTab === 'home' && (
          <div className="space-y-10">
            {/* Hero Banner from Original */}
            <div className="bg-slate-900 text-white rounded-xl p-8 sm:p-12 text-center space-y-4 shadow">
              <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-wide">
                MITAGRO
              </h1>
              <p className="text-lg text-green-400 font-medium">
                "Cultivando parcerias, transformando comunidades"
              </p>
            </div>

            {/* Sobre Nós Section (Exact text from Angular bundle) */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-800">Sobre nós</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A Mitagro é uma empresa de direito e capital angolano que nasce em 2014, com objectivo de comprar e de distribuir produtos agrícolas nacionais. Tem dois projectos essenciais que fornecem produtos a sua base logística de beneficiamento primário no Huambo e de seguida transportados à base logística em Luanda para beneficiamento final e distribuição aos clientes.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Os dois projectos têm impactado a vida das comunidades rurais, integrando as populações no mercado de trabalho na nossa Fazenda denominada Victoria e fomentando a produção através da entrega de insumos agrícolas aos pequenos produtores comprando as suas respectivas produções no Projecto Pinduka.
                </p>
                <div className="p-4 bg-green-50 text-green-900 rounded-lg text-xs leading-relaxed border border-green-200">
                  Conta com uma equipa de <strong>62 colaboradores directos</strong> e <strong>234 indirectos</strong>, beneficiando cerca de <strong>1.800 membros familiares</strong>.
                </div>
              </div>

              <div>
                <img src="/sobre nos.png" alt="Sobre nós" className="rounded-lg shadow w-full h-auto object-cover" />
              </div>
            </div>
          </div>
        )}

        {/* TAB: FAZENDA VICTORIA */}
        {activeTab === 'fazenda' && (
          <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Sobre a fazenda Victoria</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <img src="/SobreFVictoria.png" alt="Fazenda Victoria" className="rounded-lg shadow w-full" />
              <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
                <p>
                  A Fazenda Victoria está localizada na estrada nacional 250, comuna do lunge, município de bailundo, província do Huambo na coordenada geografica -12.380766, 16.063124, limitada pelos rios Tchitonga e Esfinge, está à 28 km da estação de caminho de ferro do Cachiungo que liga o corredor do Lobito.
                </p>
                <p>
                  Todos os nossos produtos são vendidos a redes de supermercados. A Fazenda também serve de plataforma de apoio ao projecto Pinduka, formando os pequenos agricultores e experimento de insumos agrícolas.
                </p>
                <div className="space-y-2 pt-2">
                  <h3 className="font-bold text-slate-800">O que fazemos?</h3>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    <li>Produção agrícola</li>
                    <li>Formação de Pequenos agricultores</li>
                    <li>Experimentos de insumos agrícolas</li>
                    <li>Estágios Profissionais</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: PINDUKA */}
        {activeTab === 'pinduka' && (
          <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 space-y-6">
            <div className="flex items-center gap-3">
              <img src="/logo_pinduka.png" alt="Pinduka" className="h-10" />
              <h2 className="text-2xl font-bold text-slate-800">Sobre o Projecto Pinduka</h2>
            </div>
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                O Pinduka é um projecto que iniciou em 2018, com perspectivas de fomentar a produção agrícola aos pequenos agricultores das províncias do Huambo, Bié e Cuanza Sul. O conceito é de apoiar os agricultores com insumos agrícolas, acompanhamento técnico e escoamento da respectiva produção.
              </p>
              <p>
                O projecto conta com 510 agricultores cadastrados numa área bruta de 765 hectares e 80 fomentados numa área de 120 hectares com a produção do repolho e em rotação, temos a cultura do milho e cebola.
              </p>
              <p>
                O projecto gera cerca de 400 empregos directos e 1300 indirectos e em cruzeiro poderá gerar cerca de 3.000 empregos directos. Toda produção dos pequenos agricultores é colhida e enviada para base logística de beneficiamento primário e de seguida para base logística de distribuição.
              </p>
              <p>
                O projecto é catalisador, visando o fomento da produção agrícola, geração de riqueza, desenvolvimento das comunidades e assentamento das populações rurais.
              </p>
            </div>
          </div>
        )}

        {/* TAB: PRODUTOS */}
        {activeTab === 'produtos' && (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-slate-800">Nossos Produtos</h2>
              <p className="text-xs text-slate-600 max-w-2xl mx-auto">
                Conheça a nossa linha de produtos agrícolas de alta qualidade, cultivados com tecnologias avançadas e práticas sustentáveis.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {products.map((p) => (
                <div key={p.id} className="bg-white p-4 rounded-xl border border-slate-200 text-center space-y-2">
                  <img src={p.image} alt={p.name} className="h-28 mx-auto object-contain" />
                  <div className="font-bold text-sm text-slate-800">{p.name}</div>
                  <div className="text-[11px] text-green-700 font-semibold">{p.category}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: SERVIÇOS */}
        {activeTab === 'servicos' && (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-slate-800">Nossos Serviços</h2>
              <p className="text-xs text-slate-600 max-w-2xl mx-auto">
                Na Mitagro, Lda, oferecemos soluções agrícolas completas, garantindo produtividade e sustentabilidade.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((s) => (
                <div key={s.id} className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                  <div className="font-bold text-sm text-slate-800">{s.title}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: CONTACTOS */}
        {activeTab === 'contactos' && (
          <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Contactos</h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-slate-700">
              <div className="space-y-2">
                <div><strong>Telefones:</strong> (+244) 946 633 872 / (+244) 933 093 284</div>
                <div><strong>E-mail:</strong> geral@mitagro.ao</div>
                <div><strong>WhatsApp:</strong> +244 946 633 872</div>
              </div>
              <div className="space-y-2">
                <div><strong>Base Huambo:</strong> Huambo, Angola</div>
                <div><strong>Base Luanda:</strong> Luanda, Angola</div>
                <div><strong>Desenvolvido originalmente por:</strong> ONE DIGITAL</div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Original Footer Replication */}
      <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800 text-center text-xs space-y-2">
        <div>© Mitagro 2025. Desenvolvido por ONE DIGITAL.</div>
        <div className="text-slate-500">Réplica fiel extraída do site oficial mitagro.ao</div>
      </footer>

    </div>
  );
}
