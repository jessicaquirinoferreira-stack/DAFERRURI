import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Youtube, 
  MapPin, 
  Mail, 
  Phone, 
  Save, 
  Truck, 
  Sparkles,
  Share2
} from 'lucide-react';

export const AdminSocial: React.FC = () => {
  const { settings, updateSettings } = useStore();
  const [formData, setFormData] = useState({ ...settings });
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Header */}
      <div>
        <h2 className="font-serif-luxury text-xl font-bold text-[#FDF8F7]">
          Redes Sociais & Canais de Atendimento
        </h2>
        <p className="text-xs text-[#8A8A8A]">
          Configure o WhatsApp principal de vendas da DaFeruri e links das redes sociais que alimentam o rodapé e todos os gatilhos do site em tempo real.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* WhatsApp Master Configuration Card */}
        <div className="bg-[#140F0F] border border-emerald-500/30 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center gap-2.5 text-emerald-400">
            <div className="p-2 rounded-xl bg-emerald-950 border border-emerald-500/40">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#FDF8F7]">WhatsApp Oficial de Vendas & Gatilhos</h3>
              <p className="text-[11px] text-[#8A8A8A]">
                Todos os botões de finalizar compra, dúvidas e suporte enviarão mensagens para este número.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs text-[#8A8A8A] mb-1 font-medium">
                Número do WhatsApp (com DDD e DDI 55) *
              </label>
              <input
                type="text"
                required
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                placeholder="5511999998888"
                className="w-full bg-[#110D0D] border border-emerald-500/40 rounded-xl px-3.5 py-2.5 text-xs text-[#FDF8F7] focus:outline-none focus:border-emerald-400"
              />
              <span className="text-[10px] text-[#8A8A8A] mt-1 block">
                Exemplo: 5511999998888 (sem traços ou espaços)
              </span>
            </div>

            <div>
              <label className="block text-xs text-[#8A8A8A] mb-1 font-medium">
                Mensagem Padrão de Boas-Vindas
              </label>
              <input
                type="text"
                value={formData.whatsappOrderTemplate}
                onChange={(e) => setFormData({ ...formData, whatsappOrderTemplate: e.target.value })}
                placeholder="Olá DaFeruri! Gostaria de tirar dúvidas sobre cosméticos..."
                className="w-full bg-[#110D0D] border border-emerald-500/40 rounded-xl px-3.5 py-2.5 text-xs text-[#FDF8F7] focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>
        </div>

        {/* Social Media Links Card */}
        <div className="bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#1F1717] text-[#E8A09A]">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#FDF8F7]">Links das Redes Sociais</h3>
              <p className="text-[11px] text-[#8A8A8A]">
                Exibidos com elegância no rodapé do e-commerce.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs text-[#8A8A8A] mb-1 flex items-center gap-1.5">
                <Instagram className="w-3.5 h-3.5 text-[#E8A09A]" /> Instagram Oficial
              </label>
              <input
                type="url"
                value={formData.instagramUrl}
                onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })}
                placeholder="https://instagram.com/daferuri"
                className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3.5 py-2.5 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#8A8A8A] mb-1 flex items-center gap-1.5">
                <Facebook className="w-3.5 h-3.5 text-[#E8A09A]" /> Facebook Fanpage
              </label>
              <input
                type="url"
                value={formData.facebookUrl}
                onChange={(e) => setFormData({ ...formData, facebookUrl: e.target.value })}
                placeholder="https://facebook.com/daferuri"
                className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3.5 py-2.5 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#8A8A8A] mb-1 flex items-center gap-1.5">
                <Youtube className="w-3.5 h-3.5 text-[#E8A09A]" /> Canal no YouTube
              </label>
              <input
                type="url"
                value={formData.youtubeUrl}
                onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
                placeholder="https://youtube.com/@daferuri"
                className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3.5 py-2.5 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#8A8A8A] mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#E8A09A]" /> TikTok / Vídeos Curtos
              </label>
              <input
                type="url"
                value={formData.tiktokUrl || ''}
                onChange={(e) => setFormData({ ...formData, tiktokUrl: e.target.value })}
                placeholder="https://tiktok.com/@daferuri"
                className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3.5 py-2.5 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
              />
            </div>
          </div>
        </div>

        {/* Store Information & Shipping Card */}
        <div className="bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl p-5 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-[#FDF8F7]">Informações Gerais da Loja & Frete Grátis</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-[#8A8A8A] mb-1">E-mail de Contato</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="contato@daferuri.com.br"
                className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3.5 py-2.5 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#8A8A8A] mb-1 flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#E8A09A]" /> Valor Mínimo para Frete Grátis (R$)
              </label>
              <input
                type="number"
                step="1"
                value={formData.freeShippingThreshold}
                onChange={(e) => setFormData({ ...formData, freeShippingThreshold: parseFloat(e.target.value) || 0 })}
                placeholder="199.00"
                className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3.5 py-2.5 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs text-[#8A8A8A] mb-1">Endereço Físico / Showroom</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Av. Paulista, 1000 - Bela Vista, São Paulo - SP"
                className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3.5 py-2.5 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
              />
            </div>
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-3 pt-2">
          {isSaved && (
            <span className="text-xs font-semibold text-emerald-400">
              ✓ Configurações salvas e sincronizadas!
            </span>
          )}
          <button
            type="submit"
            className="px-8 py-3 rounded-xl bg-rose-gold-gradient text-[#0D0D0D] font-bold text-xs shadow-rose-gold hover:brightness-110 flex items-center gap-2 cursor-pointer transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Salvar Alterações</span>
          </button>
        </div>
      </form>

    </div>
  );
};
