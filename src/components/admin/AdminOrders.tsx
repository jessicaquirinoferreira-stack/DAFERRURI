import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Order, OrderStatus } from '../../types';
import { 
  Search, 
  ShoppingBag, 
  MessageCircle, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Truck, 
  XCircle, 
  AlertCircle,
  Eye,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AdminOrders: React.FC = () => {
  const { orders, updateOrderStatus } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('Todos');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const statuses: OrderStatus[] = ['Pendente', 'Confirmado', 'Em Preparo', 'Enviado', 'Entregue', 'Cancelado'];

  const filteredOrders = orders.filter((o) => {
    const matchesSearch = 
      o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customerPhone.includes(searchTerm);
    const matchesStatus = filterStatus === 'Todos' || o.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleOpenWhatsAppCustomer = (phone: string, customerName: string, orderNumber: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    const msg = encodeURIComponent(
      `Olá ${customerName}! ✨ Aqui é da *DaFeruri*. Estamos entrando em contato sobre o seu Pedido *#${orderNumber}*.`
    );
    window.open(`https://wa.me/${cleanPhone.startsWith('55') ? cleanPhone : `55${cleanPhone}`}?text=${msg}`, '_blank');
  };

  const getStatusBadgeClass = (status: OrderStatus) => {
    switch (status) {
      case 'Entregue':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'Enviado':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'Em Preparo':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'Confirmado':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Cancelado':
        return 'bg-red-500/20 text-red-300 border-red-500/40';
      default:
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-luxury text-xl font-bold text-[#FDF8F7] flex items-center gap-2">
            <span>Histórico de Pedidos & Vendas ({orders.length})</span>
          </h2>
          <p className="text-xs text-[#8A8A8A]">
            Acompanhe pedidos enviados via WhatsApp e vendas realizadas no PDV em tempo real.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl p-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-[#8A8A8A] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por cliente, telefone ou número do pedido..."
            className="w-full bg-[#110D0D] border border-[#E8A09A]/20 rounded-xl pl-9 pr-3 py-2 text-xs text-[#FDF8F7] placeholder-[#8A8A8A] focus:outline-none focus:border-[#E8A09A]"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto">
          {['Todos', ...statuses].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                filterStatus === st
                  ? 'bg-rose-gold-gradient text-[#0D0D0D] font-bold'
                  : 'bg-[#181212] text-[#8A8A8A] hover:text-[#FDF8F7]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E8A09A]/15 bg-[#181212] text-[#8A8A8A]">
                <th className="py-3.5 px-4 font-medium">Pedido</th>
                <th className="py-3.5 px-4 font-medium">Cliente & Contato</th>
                <th className="py-3.5 px-4 font-medium">Canal</th>
                <th className="py-3.5 px-4 font-medium">Itens</th>
                <th className="py-3.5 px-4 font-medium">Total</th>
                <th className="py-3.5 px-4 font-medium">Status</th>
                <th className="py-3.5 px-4 font-medium">Data</th>
                <th className="py-3.5 px-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8A09A]/10">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-[#8A8A8A]">
                    Nenhum pedido encontrado.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#1A1414] transition-colors">
                    
                    {/* Order Number */}
                    <td className="py-3.5 px-4 font-bold text-[#F5C4BC]">
                      #{order.orderNumber}
                    </td>

                    {/* Customer */}
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#FDF8F7]">{order.customerName}</div>
                      <div className="text-[10px] text-[#8A8A8A] flex items-center gap-1 mt-0.5">
                        <span>{order.customerPhone}</span>
                      </div>
                    </td>

                    {/* Channel */}
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        order.source === 'whatsapp' 
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-indigo-950 text-indigo-400 border border-indigo-500/30'
                      }`}>
                        {order.source === 'whatsapp' ? 'WhatsApp' : 'PDV Balcão'}
                      </span>
                    </td>

                    {/* Items count */}
                    <td className="py-3.5 px-4 text-[#8A8A8A]">
                      {order.items.length} produto(s)
                    </td>

                    {/* Total */}
                    <td className="py-3.5 px-4 font-bold text-rose-gold-metallic">
                      R$ {order.total.toFixed(2).replace('.', ',')}
                    </td>

                    {/* Status Select */}
                    <td className="py-3.5 px-4">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                        className={`text-[10px] font-semibold rounded-lg px-2 py-1 border bg-[#110D0D] cursor-pointer ${getStatusBadgeClass(order.status)}`}
                      >
                        {statuses.map((s) => (
                          <option key={s} value={s} className="bg-[#110D0D] text-white">
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-[#8A8A8A]">
                      {new Date(order.createdAt).toLocaleDateString('pt-BR')} {new Date(order.createdAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {order.customerPhone && order.customerPhone.replace(/\D/g, '').length >= 10 && (
                          <button
                            onClick={() => handleOpenWhatsAppCustomer(order.customerPhone, order.customerName, order.orderNumber)}
                            className="p-1.5 rounded-lg bg-emerald-950 text-emerald-400 hover:bg-emerald-900 border border-emerald-500/30 transition-colors"
                            title="Conversar no WhatsApp"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-1.5 rounded-lg bg-[#1F1717] hover:bg-[#E8A09A]/20 text-[#E8A09A] border border-[#E8A09A]/30 transition-colors"
                          title="Ver Detalhes do Pedido"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#110D0D] border border-[#E8A09A]/40 rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#E8A09A]/20 pb-3">
                <div>
                  <h3 className="font-serif-luxury text-lg font-bold text-[#FDF8F7]">
                    Pedido #{selectedOrder.orderNumber}
                  </h3>
                  <span className="text-xs text-[#8A8A8A]">
                    Canal: {selectedOrder.source === 'whatsapp' ? 'Site / WhatsApp' : 'PDV Balcão'} • {new Date(selectedOrder.createdAt).toLocaleString('pt-BR')}
                  </span>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="p-1 text-[#8A8A8A] hover:text-[#FDF8F7]">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              {/* Customer and Address Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#161111] p-4 rounded-2xl border border-[#E8A09A]/20 text-xs">
                <div>
                  <h4 className="font-semibold text-[#F5C4BC] mb-1">Dados do Cliente:</h4>
                  <p className="text-[#FDF8F7] font-medium">{selectedOrder.customerName}</p>
                  <p className="text-[#8A8A8A]">{selectedOrder.customerPhone}</p>
                  <p className="text-[#8A8A8A] mt-1">Forma de Pagamento: <strong className="text-[#FDF8F7]">{selectedOrder.paymentMethod}</strong></p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#F5C4BC] mb-1">Endereço de Entrega:</h4>
                  <p className="text-[#8A8A8A] leading-relaxed">{selectedOrder.customerAddress}</p>
                  <p className="text-[#8A8A8A] mt-1">Método: <strong className="text-[#FDF8F7]">{selectedOrder.shippingMethod}</strong></p>
                </div>
              </div>

              {/* Items list */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#E8A09A]">
                  Itens Comprados
                </h4>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-[#161111] p-2.5 rounded-xl text-xs">
                      <div className="flex items-center gap-2.5">
                        {item.image && (
                          <img src={item.image} alt={item.productName} className="w-9 h-9 rounded-lg object-cover" />
                        )}
                        <div>
                          <div className="font-semibold text-[#FDF8F7]">{item.productName}</div>
                          <div className="text-[10px] text-[#8A8A8A]">
                            {item.quantity}x de R$ {item.unitPrice.toFixed(2)}
                          </div>
                        </div>
                      </div>
                      <span className="font-bold text-rose-gold-metallic">
                        R$ {item.total.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial Totals */}
              <div className="bg-[#161111] p-4 rounded-2xl border border-[#E8A09A]/20 space-y-1 text-xs">
                <div className="flex justify-between text-[#8A8A8A]">
                  <span>Subtotal:</span>
                  <span>R$ {selectedOrder.subtotal.toFixed(2)}</span>
                </div>
                {selectedOrder.discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Desconto ({selectedOrder.couponCode || 'Cupom'}):</span>
                    <span>- R$ {selectedOrder.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#8A8A8A]">
                  <span>Frete ({selectedOrder.shippingMethod}):</span>
                  <span>R$ {selectedOrder.shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#FDF8F7] pt-2 border-t border-[#E8A09A]/15">
                  <span>Total do Pedido:</span>
                  <span className="text-rose-gold-metallic text-base">
                    R$ {selectedOrder.total.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>

              {/* WhatsApp direct trigger */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="px-4 py-2 rounded-xl bg-[#181212] text-xs text-[#8A8A8A] hover:text-[#FDF8F7]"
                >
                  Fechar
                </button>
                {selectedOrder.customerPhone && (
                  <button
                    onClick={() => handleOpenWhatsAppCustomer(selectedOrder.customerPhone, selectedOrder.customerName, selectedOrder.orderNumber)}
                    className="px-5 py-2 rounded-xl bg-[#25D366] text-[#0D0D0D] font-bold text-xs flex items-center gap-1.5 hover:brightness-110 transition-all"
                  >
                    <MessageCircle className="w-4 h-4 fill-black text-[#25D366]" />
                    <span>Falar com o Cliente</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
