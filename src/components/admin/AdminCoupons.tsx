import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Coupon } from '../../types';
import { Plus, Tag, Trash2, Check, X, Sparkles, Calendar, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AdminCoupons: React.FC = () => {
  const { coupons, saveCoupon, deleteCoupon } = useStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Partial<Coupon> | null>(null);

  const handleOpenAdd = () => {
    setEditingCoupon({
      code: '',
      discountType: 'percent',
      discountValue: 10,
      minOrderValue: 0,
      usageLimit: 100,
      usedCount: 0,
      isActive: true,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCoupon?.code || !editingCoupon.discountValue) return;

    await saveCoupon({
      ...editingCoupon,
      code: editingCoupon.code.trim().toUpperCase()
    } as any);

    setIsModalOpen(false);
    setEditingCoupon(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-luxury text-xl font-bold text-[#FDF8F7] flex items-center gap-2">
            <span>Gerador de Cupons de Desconto</span>
            <span className="px-2.5 py-0.5 rounded-full bg-rose-gold-gradient text-[#0D0D0D] text-[11px] font-bold">
              {coupons.length} Criados
            </span>
          </h2>
          <p className="text-xs text-[#8A8A8A]">
            Crie cupons promocionais para campanhas no Instagram, WhatsApp ou fidelização de clientes.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-xl bg-rose-gold-gradient text-[#0D0D0D] font-bold text-xs shadow-rose-gold-sm hover:brightness-110 flex items-center justify-center gap-1.5 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Criar Novo Cupom</span>
        </button>
      </div>

      {/* Coupons Table */}
      <div className="bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E8A09A]/15 bg-[#181212] text-[#8A8A8A]">
                <th className="py-3.5 px-4 font-medium">Código do Cupom</th>
                <th className="py-3.5 px-4 font-medium">Desconto</th>
                <th className="py-3.5 px-4 font-medium">Pedido Mínimo</th>
                <th className="py-3.5 px-4 font-medium">Usos Realizados</th>
                <th className="py-3.5 px-4 font-medium">Expiração</th>
                <th className="py-3.5 px-4 font-medium">Status</th>
                <th className="py-3.5 px-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8A09A]/10">
              {coupons.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#8A8A8A]">
                    Nenhum cupom cadastrado ainda. Clique em "Criar Novo Cupom".
                  </td>
                </tr>
              ) : (
                coupons.map((coupon) => (
                  <tr key={coupon.id} className="hover:bg-[#1A1414] transition-colors">
                    
                    {/* Code */}
                    <td className="py-3.5 px-4 font-bold text-[#F5C4BC] flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5 text-[#E8A09A]" />
                      <span className="tracking-wider bg-[#1F1717] px-2.5 py-1 rounded-md border border-[#E8A09A]/25">
                        {coupon.code}
                      </span>
                    </td>

                    {/* Discount Value */}
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-emerald-400">
                        {coupon.discountType === 'percent'
                          ? `${coupon.discountValue}% OFF`
                          : `R$ ${coupon.discountValue.toFixed(2)} OFF`}
                      </span>
                    </td>

                    {/* Min Order */}
                    <td className="py-3.5 px-4 text-[#8A8A8A]">
                      {coupon.minOrderValue && coupon.minOrderValue > 0
                        ? `R$ ${coupon.minOrderValue.toFixed(2)}`
                        : 'Sem valor mínimo'}
                    </td>

                    {/* Uses Counter */}
                    <td className="py-3.5 px-4 text-[#FDF8F7]">
                      <span>{coupon.usedCount || 0}</span>
                      {coupon.usageLimit && (
                        <span className="text-[#8A8A8A]"> / {coupon.usageLimit} max</span>
                      )}
                    </td>

                    {/* Expiration */}
                    <td className="py-3.5 px-4 text-[#8A8A8A]">
                      {coupon.expiresAt
                        ? new Date(coupon.expiresAt).toLocaleDateString('pt-BR')
                        : 'Sem validade'}
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        coupon.isActive 
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                          : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                      }`}>
                        {coupon.isActive ? 'Ativo' : 'Pausado'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => {
                          if (window.confirm(`Excluir o cupom "${coupon.code}"?`)) {
                            deleteCoupon(coupon.id);
                          }
                        }}
                        className="p-1.5 rounded-lg bg-[#1F1717] hover:bg-red-500/20 text-rose-400 border border-rose-500/30 transition-colors"
                        title="Excluir Cupom"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Create Coupon */}
      <AnimatePresence>
        {isModalOpen && editingCoupon && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#110D0D] border border-[#E8A09A]/40 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#E8A09A]/20 pb-3">
                <h3 className="font-serif-luxury text-lg font-bold text-[#FDF8F7]">
                  Criar Novo Cupom de Desconto
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-1 text-[#8A8A8A] hover:text-[#FDF8F7]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1">Código do Cupom (ex: DAFERURI15) *</label>
                  <input
                    type="text"
                    required
                    value={editingCoupon.code || ''}
                    onChange={(e) => setEditingCoupon({ ...editingCoupon, code: e.target.value.toUpperCase() })}
                    placeholder="BEMVINDA10"
                    className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] uppercase tracking-wider font-bold focus:outline-none focus:border-[#E8A09A]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1">Tipo de Desconto *</label>
                    <select
                      value={editingCoupon.discountType || 'percent'}
                      onChange={(e) => setEditingCoupon({ ...editingCoupon, discountType: e.target.value as any })}
                      className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    >
                      <option value="percent">Porcentagem (%)</option>
                      <option value="fixed">Valor Fixo (R$)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1">
                      {editingCoupon.discountType === 'percent' ? 'Porcentagem (%) *' : 'Valor (R$) *'}
                    </label>
                    <input
                      type="number"
                      step="1"
                      required
                      value={editingCoupon.discountValue ?? 10}
                      onChange={(e) => setEditingCoupon({ ...editingCoupon, discountValue: parseFloat(e.target.value) || 0 })}
                      placeholder="10"
                      className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1">Pedido Mínimo (R$)</label>
                    <input
                      type="number"
                      step="5"
                      value={editingCoupon.minOrderValue ?? 0}
                      onChange={(e) => setEditingCoupon({ ...editingCoupon, minOrderValue: parseFloat(e.target.value) || 0 })}
                      placeholder="0.00"
                      className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1">Limite de Usos</label>
                    <input
                      type="number"
                      value={editingCoupon.usageLimit ?? 100}
                      onChange={(e) => setEditingCoupon({ ...editingCoupon, usageLimit: parseInt(e.target.value) || 0 })}
                      placeholder="100"
                      className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1">Data de Expiração</label>
                  <input
                    type="date"
                    value={editingCoupon.expiresAt || ''}
                    onChange={(e) => setEditingCoupon({ ...editingCoupon, expiresAt: e.target.value })}
                    className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-[#FDF8F7]">
                    <input
                      type="checkbox"
                      checked={editingCoupon.isActive ?? true}
                      onChange={(e) => setEditingCoupon({ ...editingCoupon, isActive: e.target.checked })}
                      className="rounded border-[#E8A09A] text-[#E8A09A]"
                    />
                    <span>Cupom Ativo e Disponível para Uso</span>
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E8A09A]/20">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-[#181212] text-[#8A8A8A] hover:text-[#FDF8F7] text-xs font-semibold"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-rose-gold-gradient text-[#0D0D0D] font-bold text-xs shadow-rose-gold hover:brightness-110"
                  >
                    Salvar Cupom
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
