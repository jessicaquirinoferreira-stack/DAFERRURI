import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ToastContainer } from './components/Toast';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { 
  Sparkles, 
  Search, 
  Flame, 
  Crown, 
  ShieldCheck, 
  Truck, 
  Heart, 
  MessageCircle, 
  ArrowRight,
  Filter
} from 'lucide-react';
import { motion } from 'motion/react';

const StoreContent: React.FC = () => {
  const { 
    activeView, 
    isAdminLoggedIn, 
    products, 
    selectedCategory, 
    searchQuery, 
    sortBy,
    setSelectedCategory,
    settings
  } = useStore();

  // If in Admin Mode, display full-screen Admin Dashboard
  if (activeView === 'admin' && isAdminLoggedIn) {
    return (
      <>
        <AdminDashboard />
        <ToastContainer />
      </>
    );
  }

  // Filter & Sort Products
  const activeProducts = products.filter((p) => p.isActive);

  const filteredProducts = activeProducts.filter((product) => {
    const matchesCategory = 
      selectedCategory === 'Todos' || product.category === selectedCategory;
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.sku && product.sku.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') {
      const priceA = a.promoPrice !== undefined ? a.promoPrice : a.price;
      const priceB = b.promoPrice !== undefined ? b.promoPrice : b.price;
      return priceA - priceB;
    }
    if (sortBy === 'price-desc') {
      const priceA = a.promoPrice !== undefined ? a.promoPrice : a.price;
      const priceB = b.promoPrice !== undefined ? b.promoPrice : b.price;
      return priceB - priceA;
    }
    if (sortBy === 'newest') {
      return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    }
    // Default 'featured'
    if (a.isFeatured && !b.isFeatured) return -1;
    if (!a.isFeatured && b.isFeatured) return 1;
    return 0;
  });

  const featuredItems = activeProducts.filter((p) => p.isFeatured);

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#FDF8F7] flex flex-col selection:bg-[#E8A09A] selection:text-[#0D0D0D]">
      
      {/* Main Header */}
      <Header />

      {/* Main Container */}
      <main className="flex-1">
        
        {/* Rotating Hero Banner Carousel */}
        <HeroBanner />

        {/* Brand Promise Strip */}
        <section className="bg-[#120E0E] border-y border-[#E8A09A]/15 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center sm:text-left">
              
              <div className="flex items-center justify-center sm:justify-start gap-2.5">
                <div className="p-2 rounded-xl bg-[#1A1414] text-[#E8A09A] border border-[#E8A09A]/20">
                  <Crown className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#F5C4BC]">Linha Premium</h4>
                  <p className="text-[10.5px] text-[#8A8A8A]">Cosméticos de alta fixação</p>
                </div>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-2.5">
                <div className="p-2 rounded-xl bg-[#1A1414] text-[#E8A09A] border border-[#E8A09A]/20">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#F5C4BC]">Entrega Expressa</h4>
                  <p className="text-[10.5px] text-[#8A8A8A]">Envio ágil para todo o Brasil</p>
                </div>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-2.5">
                <div className="p-2 rounded-xl bg-[#1A1414] text-[#E8A09A] border border-[#E8A09A]/20">
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#F5C4BC]">Suporte no WhatsApp</h4>
                  <p className="text-[10.5px] text-[#8A8A8A]">Consultoria de beleza personalizada</p>
                </div>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-2.5">
                <div className="p-2 rounded-xl bg-[#1A1414] text-[#E8A09A] border border-[#E8A09A]/20">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#F5C4BC]">100% Original</h4>
                  <p className="text-[10.5px] text-[#8A8A8A]">Qualidade e procedência</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Featured Highlights Strip if exists */}
        {featuredItems.length > 0 && selectedCategory === 'Todos' && !searchQuery && (
          <section className="py-12 bg-gradient-to-b from-[#0D0D0D] to-[#120E0E] border-b border-[#E8A09A]/15">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="flex items-center justify-between mb-8">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8A09A] uppercase tracking-widest">
                    <Flame className="w-4 h-4 text-[#E8A09A]" />
                    <span>Os Mais Queridos</span>
                  </div>
                  <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#FDF8F7]">
                    Destaques Especiais DaFeruri
                  </h2>
                </div>

                <span className="text-xs text-[#8A8A8A] hidden sm:inline">
                  {featuredItems.length} produtos selecionados
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredItems.slice(0, 4).map((product) => (
                  <ProductCard key={`featured-${product.id}`} product={product} />
                ))}
              </div>

            </div>
          </section>
        )}

        {/* Main Product Vitrine Section */}
        <section id="vitrine-section" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Vitrine Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="font-cinzel text-xs font-bold tracking-widest text-[#E8A09A] uppercase">
              Catálogo Oficial
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#FDF8F7]">
              {searchQuery ? `Resultados para "${searchQuery}"` : 'Explore Nossos Produtos'}
            </h2>
            <p className="text-xs sm:text-sm text-[#8A8A8A]">
              Fórmulas inovadoras, pigmentos sofisticados e acessórios desenvolvidos para realçar sua autenticidade.
            </p>
          </div>

          {/* Category & Sorting Filter Bar */}
          <CategoryFilter />

          {/* Products Grid */}
          {sortedProducts.length === 0 ? (
            <div className="text-center py-16 bg-[#130F0F] rounded-3xl border border-[#E8A09A]/20 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#1A1414] border border-[#E8A09A]/30 flex items-center justify-center mx-auto text-[#8A8A8A]">
                <Search className="w-7 h-7 text-[#E8A09A]/60" />
              </div>
              <h3 className="font-serif-luxury text-xl font-bold text-[#FDF8F7]">
                Nenhum produto encontrado
              </h3>
              <p className="text-xs text-[#8A8A8A] max-w-md mx-auto">
                Não encontramos itens para a categoria ou termo de busca selecionado. Tente alterar os filtros.
              </p>
              <button
                onClick={() => setSelectedCategory('Todos')}
                className="px-6 py-2.5 rounded-full bg-rose-gold-gradient text-[#0D0D0D] font-semibold text-xs shadow-rose-gold-sm hover:brightness-110 transition-all cursor-pointer"
              >
                Ver Todas as Categorias
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

        </section>

        {/* Brand Concept & Story Section */}
        <section className="py-16 bg-[#120D0D] border-t border-[#E8A09A]/20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C1414] border border-[#E8A09A]/30">
                  <Sparkles className="w-3.5 h-3.5 text-[#E8A09A]" />
                  <span className="text-[11px] font-bold text-[#F5C4BC] uppercase tracking-wider">
                    Beleza • Confiança • Realce
                  </span>
                </div>

                <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#FDF8F7] leading-tight">
                  A Experiência de Luxo que Sua Rotina de Beleza Merece
                </h2>

                <p className="text-xs sm:text-sm text-[#8A8A8A] leading-relaxed">
                  Na <strong className="text-[#F5C4BC]">DaFeruri</strong>, acreditamos que maquiagem e cuidados pessoais são formas de celebração e expressão da sua força. Cada cosmético, fragrância e acessório é rigorosamente curado para proporcionar texturas sensoriais e acabamentos impecáveis.
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FDF8F7]">
                    <div className="w-6 h-6 rounded-full bg-[#1F1717] border border-[#E8A09A]/40 flex items-center justify-center text-[#E8A09A]">
                      ✓
                    </div>
                    <span>Atendimento consultivo VIP</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FDF8F7]">
                    <div className="w-6 h-6 rounded-full bg-[#1F1717] border border-[#E8A09A]/40 flex items-center justify-center text-[#E8A09A]">
                      ✓
                    </div>
                    <span>Frete calculado em tempo real</span>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    onClick={() => {
                      const vitrine = document.getElementById('vitrine-section');
                      if (vitrine) vitrine.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-6 py-3 rounded-full bg-[#1C1414] border border-[#E8A09A]/40 text-[#F5C4BC] hover:bg-[#E8A09A] hover:text-[#0D0D0D] text-xs font-bold transition-all flex items-center gap-2 group cursor-pointer"
                  >
                    <span>Conferir Todos os Produtos</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Decorative Visual Card */}
              <div className="relative aspect-video sm:aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden border border-[#E8A09A]/30 shadow-2xl bg-[#181212]">
                <img
                  src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1000&auto=format&fit=crop"
                  alt="DaFeruri Coleção de Luxo"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-black/20" />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#0D0D0D]/80 backdrop-blur-md border border-[#E8A09A]/30">
                  <span className="text-[10px] text-[#E8A09A] font-bold uppercase tracking-wider block">
                    Curadoria Exclusiva
                  </span>
                  <h4 className="font-serif-luxury text-base font-bold text-white">
                    Produtos desenvolvidos para mulheres que valorizam alta performance.
                  </h4>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* Main Footer with Admin Link */}
      <Footer />

      {/* Interactive Modals & Drawers */}
      <ProductModal />
      <CartDrawer />
      <AdminLoginModal />
      <FloatingWhatsApp />
      <ToastContainer />

    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <StoreContent />
    </StoreProvider>
  );
}
