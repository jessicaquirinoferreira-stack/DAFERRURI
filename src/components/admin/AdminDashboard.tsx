import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Logo } from '../Logo';
import { AdminOverview } from './AdminOverview';
import { AdminProducts } from './AdminProducts';
import { AdminBanners } from './AdminBanners';
import { AdminSocial } from './AdminSocial';
import { AdminPOS } from './AdminPOS';
import { AdminCoupons } from './AdminCoupons';
import { AdminOrders } from './AdminOrders';
import { 
  LayoutDashboard, 
  Package, 
  Image as ImageIcon, 
  Share2, 
  Calculator, 
  Tag, 
  ShoppingBag, 
  LogOut, 
  Store, 
  ShieldCheck,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { logoutAdmin, setActiveView, orders, products } = useStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Visão Geral & Métricas', icon: LayoutDashboard },
    { id: 'pos', label: 'PDV Completo (Caixa)', icon: Calculator, highlight: true },
    { id: 'products', label: 'Vitrine de Produtos', icon: Package, badge: products.length },
    { id: 'banners', label: 'Banners Rotativos', icon: ImageIcon },
    { id: 'orders', label: 'Pedidos & Vendas', icon: ShoppingBag, badge: orders.length },
    { id: 'coupons', label: 'Gerador de Cupons', icon: Tag },
    { id: 'social', label: 'WhatsApp & Redes Sociais', icon: Share2 },
  ];

  const handleLogout = () => {
    logoutAdmin();
    setActiveView('store');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnToStore = () => {
    setActiveView('store');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="admin-dashboard-container" className="min-h-screen bg-[#0A0707] text-[#FDF8F7] flex flex-col">
      
      {/* Admin Top Header */}
      <header className="sticky top-0 z-40 bg-[#0F0B0B]/95 backdrop-blur-md border-b border-[#E8A09A]/20 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#8A8A8A] hover:text-[#FDF8F7] rounded-lg hover:bg-[#181212]"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          
          <div className="flex items-center gap-3">
            <Logo size="sm" showTagline={false} />
            <div className="hidden sm:block pl-3 border-l border-[#E8A09A]/20">
              <span className="text-[10px] font-bold tracking-widest text-[#E8A09A] uppercase block">
                Painel Administrativo
              </span>
              <span className="text-xs text-[#8A8A8A]">admin@x.com</span>
            </div>
          </div>
        </div>

        {/* Top Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            id="btn-return-store"
            onClick={handleReturnToStore}
            className="px-3.5 py-2 rounded-xl bg-[#181212] border border-[#E8A09A]/30 text-xs font-semibold text-[#F5C4BC] hover:bg-[#E8A09A] hover:text-[#0D0D0D] transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Store className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Ver Loja Ao Vivo</span>
          </button>

          <button
            id="btn-admin-logout"
            onClick={handleLogout}
            className="p-2 sm:px-3 sm:py-2 rounded-xl bg-[#1C1212] border border-red-500/20 text-rose-400 hover:bg-red-950/40 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
            title="Sair do Painel"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sair</span>
          </button>
        </div>
      </header>

      {/* Main Admin Body: Sidebar + Main Content */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 gap-6">
        
        {/* Sidebar Nav Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0 space-y-1.5 bg-[#110D0D] border border-[#E8A09A]/20 rounded-3xl p-4 self-start sticky top-24 shadow-xl">
          <div className="px-3 py-2 text-[10px] font-bold text-[#E8A09A] uppercase tracking-widest">
            Módulos do Sistema
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`admin-nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-medium transition-all text-left cursor-pointer ${
                  isSelected
                    ? 'bg-rose-gold-gradient text-[#0D0D0D] font-bold shadow-rose-gold-sm'
                    : item.highlight
                    ? 'bg-[#181E15] text-emerald-300 border border-emerald-500/30 hover:bg-[#1E271A]'
                    : 'text-[#8A8A8A] hover:text-[#FDF8F7] hover:bg-[#181212]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isSelected ? 'bg-black/20 text-[#0D0D0D]' : 'bg-[#1C1616] text-[#E8A09A]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col p-6 space-y-3">
            <div className="flex items-center justify-between border-b border-[#E8A09A]/20 pb-3">
              <Logo size="sm" />
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-[#8A8A8A]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-1 pt-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isSelected = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                      isSelected
                        ? 'bg-rose-gold-gradient text-[#0D0D0D] font-bold'
                        : 'text-[#8A8A8A] hover:bg-[#181212] hover:text-[#FDF8F7]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Dynamic Content Panel */}
        <main className="flex-1 min-w-0">
          {activeTab === 'overview' && <AdminOverview onNavigateTab={(tab) => setActiveTab(tab)} />}
          {activeTab === 'pos' && <AdminPOS />}
          {activeTab === 'products' && <AdminProducts />}
          {activeTab === 'banners' && <AdminBanners />}
          {activeTab === 'orders' && <AdminOrders />}
          {activeTab === 'coupons' && <AdminCoupons />}
          {activeTab === 'social' && <AdminSocial />}
        </main>

      </div>
    </div>
  );
};
