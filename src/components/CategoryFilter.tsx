import React from 'react';
import { useStore } from '../context/StoreContext';
import { Sparkles, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { ProductCategory } from '../types';

export const CategoryFilter: React.FC = () => {
  const { 
    selectedCategory, 
    setSelectedCategory, 
    sortBy, 
    setSortBy,
    products
  } = useStore();

  const categories: { label: string; value: string; count: number }[] = [
    { label: 'Todos os Produtos', value: 'Todos', count: products.filter(p => p.isActive).length },
    { label: '💄 Maquiagem', value: 'Maquiagem', count: products.filter(p => p.isActive && p.category === 'Maquiagem').length },
    { label: '✨ Cosméticos & Skincare', value: 'Cosméticos', count: products.filter(p => p.isActive && p.category === 'Cosméticos').length },
    { label: '💎 Acessórios & Pincéis', value: 'Acessórios', count: products.filter(p => p.isActive && p.category === 'Acessórios').length },
    { label: '🌸 Perfumes & Fragrâncias', value: 'Perfumes', count: products.filter(p => p.isActive && p.category === 'Perfumes').length },
  ];

  return (
    <div id="category-filter-bar" className="w-full mb-8 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E8A09A]/15 pb-4">
        
        {/* Category Pills Slider */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                id={`cat-filter-${cat.value.toLowerCase()}`}
                onClick={() => setSelectedCategory(cat.value)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-2 border flex-shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-rose-gold-gradient text-[#0D0D0D] border-transparent shadow-rose-gold-sm'
                    : 'bg-[#141010] text-[#FDF8F7]/80 border-[#E8A09A]/20 hover:border-[#E8A09A]/60 hover:text-[#F5C4BC]'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isSelected ? 'bg-[#0D0D0D]/20 text-[#0D0D0D]' : 'bg-[#1F1717] text-[#E8A09A]'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Sort Options */}
        <div className="flex items-center gap-2 flex-shrink-0 self-end md:self-auto">
          <div className="flex items-center gap-1.5 text-xs text-[#8A8A8A]">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#E8A09A]" />
            <span>Ordenar por:</span>
          </div>
          <select
            id="product-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-[#141010] border border-[#E8A09A]/30 text-[#FDF8F7] text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#E8A09A] cursor-pointer"
          >
            <option value="featured">✨ Em Destaque</option>
            <option value="price-asc">Menor Preço</option>
            <option value="price-desc">Maior Preço</option>
            <option value="newest">Mais Recentes</option>
          </select>
        </div>
      </div>
    </div>
  );
};
