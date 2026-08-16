import React from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  DollarSign, 
  ShoppingBag, 
  Package, 
  AlertTriangle, 
  Sparkles, 
  ArrowUpRight, 
  TrendingUp,
  Clock,
  CheckCircle2,
  Database
} from 'lucide-react';

export const AdminOverview: React.FC<{ onNavigateTab: (tab: string) => void }> = ({ onNavigateTab }) => {
  const { products, orders, banners, coupons, seedInitialData } = useStore();

  const totalRevenue = orders.reduce((acc, o) => acc + (o.total || 0), 0);
  const totalOrders = orders.length;
  const activeProducts = products.filter((p) => p.isActive).length;
  const featuredProducts = products.filter((p) => p.isFeatured && p.isActive).length;
  const lowStockProducts = products.filter((p) => p.stock <= 5);

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-6">
      
      {/* Top Banner Alert if low stock exists */}
      {lowStockProducts.length > 0 && (
        <div className="p-4 rounded-2xl bg-[#241312] border border-amber-500/40 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-amber-300">
                Atenção: {lowStockProducts.length} produto(s) com estoque baixo (&le; 5 unidades)
              </h4>
              <p className="text-[11px] text-[#8A8A8A]">
                {lowStockProducts.map(p => p.name).slice(0, 2).join(', ')}{lowStockProducts.length > 2 ? '...' : ''}
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('products')}
            className="px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 text-xs font-semibold"
          >
            Reabastecer Estoque →
          </button>
        </div>
      )}

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Revenue */}
        <div className="bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#8A8A8A] uppercase tracking-wider">Faturamento Total</span>
            <div className="w-9 h-9 rounded-xl bg-[#1F1717] text-[#E8A09A] flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="font-serif-luxury text-2xl font-bold text-rose-gold-metallic">
              R$ {totalRevenue.toFixed(2).replace('.', ',')}
            </h3>
            <span className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" /> Pedidos WhatsApp + PDV
            </span>
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#8A8A8A] uppercase tracking-wider">Total de Pedidos</span>
            <div className="w-9 h-9 rounded-xl bg-[#1F1717] text-[#F5C4BC] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#FDF8F7]">
              {totalOrders}
            </h3>
            <span className="text-[11px] text-[#8A8A8A] mt-1 block">
              Registrados em tempo real
            </span>
          </div>
        </div>

        {/* Active Products */}
        <div className="bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#8A8A8A] uppercase tracking-wider">Produtos Ativos</span>
            <div className="w-9 h-9 rounded-xl bg-[#1F1717] text-[#E8A09A] flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#FDF8F7]">
              {activeProducts} <span className="text-xs text-[#8A8A8A] font-normal">/ {products.length}</span>
            </h3>
            <span className="text-[11px] text-[#E8A09A] mt-1 block">
              ✨ {featuredProducts} em destaque na vitrine
            </span>
          </div>
        </div>

        {/* Low Stock Warning */}
        <div className="bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#8A8A8A] uppercase tracking-wider">Estoque Crítico</span>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${lowStockProducts.length > 0 ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className={`font-serif-luxury text-2xl font-bold ${lowStockProducts.length > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
              {lowStockProducts.length}
            </h3>
            <span className="text-[11px] text-[#8A8A8A] mt-1 block">
              {lowStockProducts.length === 0 ? 'Estoque 100% regular' : 'Itens precisam de reposição'}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Action Shortcuts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => onNavigateTab('pos')}
          className="p-4 rounded-2xl bg-[#181212] border border-[#E8A09A]/30 hover:border-[#E8A09A] hover:bg-[#201818] transition-all text-left group"
        >
          <span className="text-xs font-bold text-[#F5C4BC] flex items-center justify-between">
            Abrir PDV Balcão
            <ArrowUpRight className="w-4 h-4 text-[#E8A09A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
          <p className="text-[11px] text-[#8A8A8A] mt-1">Realizar venda rápida na loja física</p>
        </button>

        <button
          onClick={() => onNavigateTab('products')}
          className="p-4 rounded-2xl bg-[#181212] border border-[#E8A09A]/30 hover:border-[#E8A09A] hover:bg-[#201818] transition-all text-left group"
        >
          <span className="text-xs font-bold text-[#F5C4BC] flex items-center justify-between">
            Adicionar Produto
            <ArrowUpRight className="w-4 h-4 text-[#E8A09A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
          <p className="text-[11px] text-[#8A8A8A] mt-1">Cadastrar novo item com fotos</p>
        </button>

        <button
          onClick={() => onNavigateTab('coupons')}
          className="p-4 rounded-2xl bg-[#181212] border border-[#E8A09A]/30 hover:border-[#E8A09A] hover:bg-[#201818] transition-all text-left group"
        >
          <span className="text-xs font-bold text-[#F5C4BC] flex items-center justify-between">
            Criar Cupom
            <ArrowUpRight className="w-4 h-4 text-[#E8A09A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
          <p className="text-[11px] text-[#8A8A8A] mt-1">Gerar desconto percentual ou fixo</p>
        </button>

        <button
          onClick={() => onNavigateTab('social')}
          className="p-4 rounded-2xl bg-[#181212] border border-[#E8A09A]/30 hover:border-[#E8A09A] hover:bg-[#201818] transition-all text-left group"
        >
          <span className="text-xs font-bold text-[#F5C4BC] flex items-center justify-between">
            Configurar WhatsApp
            <ArrowUpRight className="w-4 h-4 text-[#E8A09A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
          <p className="text-[11px] text-[#8A8A8A] mt-1">Atualizar número do WhatsApp e redes</p>
        </button>
      </div>

      {/* Recent Orders Section */}
      <div className="bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-serif-luxury text-lg font-bold text-[#FDF8F7]">
              Últimos Pedidos & Vendas
            </h3>
            <p className="text-xs text-[#8A8A8A]">Acompanhamento de vendas em tempo real</p>
          </div>
          <button
            onClick={() => onNavigateTab('orders')}
            className="text-xs text-[#E8A09A] hover:underline font-medium"
          >
            Ver todos os pedidos ({orders.length}) →
          </button>
        </div>

        {recentOrders.length === 0 ? (
          <div className="text-center py-8 text-xs text-[#8A8A8A]">
            Nenhum pedido realizado ainda. Faça um teste pelo checkout do WhatsApp ou pelo PDV!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E8A09A]/15 text-[#8A8A8A]">
                  <th className="pb-3 font-medium">Pedido</th>
                  <th className="pb-3 font-medium">Cliente</th>
                  <th className="pb-3 font-medium">Canal</th>
                  <th className="pb-3 font-medium">Valor Total</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Data</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8A09A]/10">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#1A1414] transition-colors">
                    <td className="py-3 font-bold text-[#F5C4BC]">#{order.orderNumber}</td>
                    <td className="py-3 text-[#FDF8F7]">{order.customerName}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        order.source === 'whatsapp' 
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-indigo-950 text-indigo-400 border border-indigo-500/30'
                      }`}>
                        {order.source === 'whatsapp' ? 'WhatsApp Site' : 'PDV Balcão'}
                      </span>
                    </td>
                    <td className="py-3 font-semibold text-rose-gold-metallic">
                      R$ {order.total.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-medium ${
                        order.status === 'Entregue' 
                          ? 'bg-emerald-500/20 text-emerald-300' 
                          : order.status === 'Cancelado'
                          ? 'bg-red-500/20 text-red-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 text-[#8A8A8A]">
                      {new Date(order.createdAt).toLocaleDateString('pt-BR')} {new Date(order.createdAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Cloud Database Sync Tool */}
      <div className="p-5 rounded-2xl bg-[#161111] border border-[#E8A09A]/25 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-rose-gold-gradient text-black">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#FDF8F7]">Sincronização do Banco de Dados Firestore</h4>
            <p className="text-xs text-[#8A8A8A]">
              Grave o catálogo de produtos e banners iniciais da DaFeruri no Firestore em tempo real.
            </p>
          </div>
        </div>
        <button
          onClick={seedInitialData}
          className="px-4 py-2.5 rounded-xl bg-rose-gold-gradient text-[#0D0D0D] font-bold text-xs shadow-rose-gold-sm hover:brightness-110 transition-all cursor-pointer"
        >
          Sincronizar Dados Iniciais
        </button>
      </div>

    </div>
  );
};
