import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';
import { 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Youtube, 
  MessageCircle,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    settings, 
    cart, 
    setIsCartOpen, 
    selectedCategory, 
    setSelectedCategory, 
    searchQuery, 
    setSearchQuery,
    setActiveView,
    activeView,
    isAdminLoggedIn,
    setIsAdminLoginOpen
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navCategories = [
    { label: 'Início', value: 'Todos' },
    { label: 'Vitrine', value: 'Todos' },
    { label: 'Maquiagem', value: 'Maquiagem' },
    { label: 'Cosméticos', value: 'Cosméticos' },
    { label: 'Acessórios', value: 'Acessórios' },
    { label: 'Perfumes', value: 'Perfumes' }
  ];

  const handleNavClick = (catValue: string) => {
    setActiveView('store');
    setSelectedCategory(catValue);
    setMobileMenuOpen(false);

    if (catValue !== 'Todos') {
      const el = document.getElementById('vitrine-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleScrollTo = (id: string) => {
    setActiveView('store');
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header id="main-store-header" className="sticky top-0 z-40 bg-[#0D0D0D]/95 backdrop-blur-md border-b border-[#E8A09A]/20 transition-all">
      {/* Top Banner Notice */}
      <div className="bg-[#141010] border-b border-[#E8A09A]/15 py-1.5 px-4 text-center text-xs font-medium text-[#F5C4BC] flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#E8A09A]" />
        <span>Frete Grátis para todo o Brasil em compras acima de R$ {settings.freeShippingThreshold.toFixed(2)}</span>
        <span className="hidden sm:inline text-[#8A8A8A]">|</span>
        <span className="hidden sm:inline text-[#E8A09A] font-semibold">Cupom BEMVINDA10 para 10% OFF</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div className="flex-shrink-0">
            <Logo 
              size="md" 
              onClick={() => {
                setActiveView('store');
                setSelectedCategory('Todos');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navCategories.map((cat, idx) => {
              const isCurrent = activeView === 'store' && selectedCategory === cat.value && cat.label !== 'Início';
              return (
                <button
                  key={`${cat.label}-${idx}`}
                  id={`nav-link-${cat.label.toLowerCase()}`}
                  onClick={() => handleNavClick(cat.value)}
                  className={`text-sm font-medium transition-all duration-200 relative py-1 ${
                    isCurrent 
                      ? 'text-[#E8A09A] font-semibold' 
                      : 'text-[#FDF8F7]/80 hover:text-[#F5C4BC]'
                  }`}
                >
                  {cat.label}
                  {isCurrent && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-rose-gold-gradient rounded-full" />
                  )}
                </button>
              );
            })}
            <button
              onClick={() => handleScrollTo('sobre-section')}
              className="text-sm font-medium text-[#FDF8F7]/80 hover:text-[#F5C4BC] transition-colors"
            >
              Sobre
            </button>
            <button
              onClick={() => handleScrollTo('contato-section')}
              className="text-sm font-medium text-[#FDF8F7]/80 hover:text-[#F5C4BC] transition-colors"
            >
              Contato
            </button>
          </nav>

          {/* Right Action Icons & Socials */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Social Icons (Desktop) */}
            <div className="hidden xl:flex items-center gap-2 border-r border-[#E8A09A]/20 pr-4">
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-[#8A8A8A] hover:text-[#E8A09A] transition-colors"
                  title="Instagram DaFeruri"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-[#8A8A8A] hover:text-[#E8A09A] transition-colors"
                  title="Facebook DaFeruri"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-[#8A8A8A] hover:text-[#E8A09A] transition-colors"
                  title="YouTube DaFeruri"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Live Search Toggle / Input */}
            <div className="relative">
              {showSearchInput ? (
                <div className="flex items-center bg-[#181414] border border-[#E8A09A]/40 rounded-full px-3 py-1.5 w-48 sm:w-64">
                  <Search className="w-4 h-4 text-[#E8A09A] mr-2 flex-shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar maquiagem, perfume..."
                    className="bg-transparent text-xs text-[#FDF8F7] placeholder-[#8A8A8A] focus:outline-none w-full"
                    autoFocus
                  />
                  <button 
                    onClick={() => {
                      setShowSearchInput(false);
                      setSearchQuery('');
                    }}
                    className="text-[#8A8A8A] hover:text-[#FDF8F7] ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  id="btn-search-toggle"
                  onClick={() => setShowSearchInput(true)}
                  className="p-2 text-[#FDF8F7]/80 hover:text-[#E8A09A] hover:bg-[#1A1414] rounded-full transition-colors"
                  title="Buscar produtos"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Cart Button */}
            <button
              id="btn-open-cart"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-[#FDF8F7] hover:text-[#E8A09A] bg-[#171212] border border-[#E8A09A]/30 hover:border-[#E8A09A] rounded-full transition-all duration-200 shadow-rose-gold-sm flex items-center justify-center group"
              title="Abrir carrinho"
            >
              <ShoppingBag className="w-5 h-5 text-[#F5C4BC] group-hover:scale-105 transition-transform" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-gold-gradient text-[#0D0D0D] text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Admin Quick Switch (if logged in) */}
            {isAdminLoggedIn && (
              <button
                onClick={() => setActiveView(activeView === 'admin' ? 'store' : 'admin')}
                className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeView === 'admin'
                    ? 'bg-[#E8A09A] text-[#0D0D0D] border-[#E8A09A]'
                    : 'bg-[#1C1616] text-[#E8A09A] border-[#E8A09A]/40 hover:bg-[#E8A09A]/10'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                {activeView === 'admin' ? 'Ver Loja' : 'Painel Admin'}
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              id="btn-mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#FDF8F7] hover:text-[#E8A09A] focus:outline-none"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#111111] border-b border-[#E8A09A]/20 px-4 pt-2 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 pt-2">
            {navCategories.map((cat, idx) => (
              <button
                key={`mobile-${cat.label}-${idx}`}
                onClick={() => handleNavClick(cat.value)}
                className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  selectedCategory === cat.value
                    ? 'bg-[#E8A09A]/15 text-[#E8A09A] font-semibold border border-[#E8A09A]/30'
                    : 'text-[#FDF8F7]/80 hover:bg-[#1A1414]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="border-t border-[#E8A09A]/15 pt-3 flex flex-col gap-2">
            <button
              onClick={() => handleScrollTo('sobre-section')}
              className="text-left px-3 py-1.5 text-sm text-[#8A8A8A] hover:text-[#FDF8F7]"
            >
              Sobre a DaFeruri
            </button>
            <button
              onClick={() => handleScrollTo('contato-section')}
              className="text-left px-3 py-1.5 text-sm text-[#8A8A8A] hover:text-[#FDF8F7]"
            >
              Atendimento e Contato
            </button>
            {isAdminLoggedIn ? (
              <button
                onClick={() => {
                  setActiveView('admin');
                  setMobileMenuOpen(false);
                }}
                className="mt-2 text-center w-full py-2 rounded-lg bg-rose-gold-gradient text-[#0D0D0D] font-semibold text-xs"
              >
                Acessar Painel Admin
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsAdminLoginOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="text-left px-3 py-1 text-xs text-[#8A8A8A]/70 hover:text-[#E8A09A]"
              >
                Acesso Lojista (Admin)
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
