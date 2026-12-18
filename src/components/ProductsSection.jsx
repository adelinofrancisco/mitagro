import React, { useState } from 'react';
import { Search } from 'lucide-react';
import useLocalizedData from '../i18n/useLocalizedData';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  pt: {
    headingStart: 'Catálogo de ',
    headingHighlight: 'produtos agrícolas',
    headingEnd: ' Mitagro',
    subtitle: 'Cultivados com rigor técnico no planalto angolano e colhidos no ponto ótimo de frescura para abastecer retalhistas.',
    searchPlaceholder: 'Procurar produto...',
    empty: (term) => `Nenhum produto encontrado para "${term}".`,
    categories: [
      { id: 'all', label: 'Todos' },
      { id: 'Hortícolas', label: 'Hortícolas' },
      { id: 'Frutas', label: 'Frutas' },
    ],
  },
  en: {
    headingStart: 'Mitagro ',
    headingHighlight: 'agricultural products',
    headingEnd: ' catalogue',
    subtitle: 'Grown with technical precision on the Angolan plateau and harvested at peak freshness to supply retailers.',
    searchPlaceholder: 'Search product...',
    empty: (term) => `No products found for "${term}".`,
    categories: [
      { id: 'all', label: 'All' },
      { id: 'Hortícolas', label: 'Vegetables' },
      { id: 'Frutas', label: 'Fruit' },
    ],
  },
};

export default function ProductsSection() {
  const { lang } = useLanguage();
  const { products } = useLocalizedData();
  const c = copy[lang];
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="produtos" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header — Editorial Split + Integrated Toolbar */}
        <div className="space-y-8 mb-12">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-8 border-b border-slate-200">
            <h2 className="lg:col-span-7 text-3xl sm:text-4xl lg:text-[40px] font-bold text-slate-900 font-heading tracking-[-0.025em] leading-[1.14]">
              {c.headingStart}<span className="text-agro-700">{c.headingHighlight}</span>{c.headingEnd}
            </h2>
            <p className="lg:col-span-5 text-slate-600 text-[15px] sm:text-base leading-relaxed lg:border-l lg:border-slate-200 lg:pl-8">
              {c.subtitle}
            </p>
          </div>

          {/* Filter Bar & Search anchored cleanly along baseline */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {c.categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
                    selectedCategory === cat.id
                      ? 'bg-[#E8F2EC] text-agro-800 border border-agro-600/20 shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 border border-transparent'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Quick Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={c.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-full border border-slate-200 focus:outline-none focus:border-agro-500 focus:ring-1 focus:ring-agro-500"
              />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col group"
            >
              {/* Product Image Area */}
              <div className="relative p-6 bg-gradient-to-b from-slate-50 to-agro-50/40 flex items-center justify-center h-64 overflow-hidden border-b border-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-52 w-auto object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-md"
                  onError={(e) => {
                    e.target.src = "/logo/mitagro.png";
                  }}
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-agro-800 text-[11px] font-bold px-3 py-1 rounded-full border border-slate-200/60 shadow-xs">
                  {product.categoryLabel}
                </span>
              </div>

              {/* Product Info */}
              <div className="p-6 flex-1 space-y-2">
                <h3 className="text-xl font-bold text-slate-900 font-heading">
                  {product.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 text-slate-500 text-sm">
            {c.empty(searchTerm)}
          </div>
        )}

      </div>
    </section>
  );
}
