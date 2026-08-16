import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Banner } from '../../types';
import { Plus, Edit3, Trash2, Image as ImageIcon, Eye, EyeOff, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AdminBanners: React.FC = () => {
  const { banners, saveBanner, deleteBanner } = useStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Partial<Banner> | null>(null);

  const handleOpenAdd = () => {
    setEditingBanner({
      title: 'Nova Coleção DaFeruri',
      subtitle: 'Realce sua beleza com os cosméticos e perfumes mais desejados.',
      imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1920&auto=format&fit=crop',
      buttonText: 'Explorar Vitrine',
      buttonLink: 'Todos',
      order: banners.length + 1,
      isActive: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (banner: Banner) => {
    setEditingBanner({ ...banner });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBanner?.title || !editingBanner?.imageUrl) return;

    await saveBanner(editingBanner as any);
    setIsModalOpen(false);
    setEditingBanner(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-luxury text-xl font-bold text-[#FDF8F7]">
            Banners Rotativos do Topo ({banners.length})
          </h2>
          <p className="text-xs text-[#8A8A8A]">
            Gerencie os slides e campanhas exibidos no carrossel da página principal.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-xl bg-rose-gold-gradient text-[#0D0D0D] font-bold text-xs shadow-rose-gold-sm hover:brightness-110 flex items-center justify-center gap-1.5 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Banner</span>
        </button>
      </div>

      {/* Banners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className="bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between"
          >
            {/* Banner Preview Image */}
            <div className="relative aspect-[21/9] w-full bg-[#181212] overflow-hidden">
              <img
                src={banner.imageUrl}
                alt={banner.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 flex flex-col justify-end">
                <span className="text-[10px] text-[#E8A09A] font-bold uppercase tracking-wider">
                  Slide {index + 1} • {banner.buttonLink}
                </span>
                <h3 className="font-serif-luxury text-base font-bold text-white leading-snug">
                  {banner.title}
                </h3>
              </div>

              {/* Status Badge */}
              <div className="absolute top-3 right-3">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                  banner.isActive 
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                    : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                }`}>
                  {banner.isActive ? 'Ativo' : 'Inativo'}
                </span>
              </div>
            </div>

            {/* Banner Content & Actions */}
            <div className="p-4 flex items-center justify-between border-t border-[#E8A09A]/15 bg-[#161111]">
              <div className="text-xs text-[#8A8A8A] truncate mr-2">
                <span className="font-semibold text-[#FDF8F7]">Botão:</span> {banner.buttonText} → ({banner.buttonLink})
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  onClick={() => handleOpenEdit(banner)}
                  className="p-1.5 rounded-lg bg-[#1F1717] hover:bg-[#E8A09A]/20 text-[#E8A09A] border border-[#E8A09A]/30 transition-colors"
                  title="Editar Banner"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    if (window.confirm(`Excluir o banner "${banner.title}"?`)) {
                      deleteBanner(banner.id);
                    }
                  }}
                  className="p-1.5 rounded-lg bg-[#1F1717] hover:bg-red-500/20 text-rose-400 border border-rose-500/30 transition-colors"
                  title="Excluir Banner"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Add / Edit Banner */}
      <AnimatePresence>
        {isModalOpen && editingBanner && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#110D0D] border border-[#E8A09A]/40 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#E8A09A]/20 pb-3">
                <h3 className="font-serif-luxury text-lg font-bold text-[#FDF8F7]">
                  {editingBanner.id ? 'Editar Banner' : 'Novo Banner Rotativo'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-1 text-[#8A8A8A] hover:text-[#FDF8F7]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-3.5">
                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1">Título do Banner *</label>
                  <input
                    type="text"
                    required
                    value={editingBanner.title || ''}
                    onChange={(e) => setEditingBanner({ ...editingBanner, title: e.target.value })}
                    placeholder="Ex: Realce Sua Beleza Natural"
                    className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1">Subtítulo / Frase Promocional</label>
                  <input
                    type="text"
                    value={editingBanner.subtitle || ''}
                    onChange={(e) => setEditingBanner({ ...editingBanner, subtitle: e.target.value })}
                    placeholder="Ex: Conheça nossa linha exclusiva de maquiagens importadas."
                    className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1">URL da Imagem de Fundo (1920x800) *</label>
                  <input
                    type="url"
                    required
                    value={editingBanner.imageUrl || ''}
                    onChange={(e) => setEditingBanner({ ...editingBanner, imageUrl: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                  />
                  {editingBanner.imageUrl && (
                    <div className="mt-2 aspect-[21/8] rounded-xl overflow-hidden border border-[#E8A09A]/20 bg-[#181212]">
                      <img src={editingBanner.imageUrl} alt="Pré-visualização" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1">Texto do Botão CTA</label>
                    <input
                      type="text"
                      value={editingBanner.buttonText || ''}
                      onChange={(e) => setEditingBanner({ ...editingBanner, buttonText: e.target.value })}
                      placeholder="Conferir Coleção"
                      className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1">Link / Categoria</label>
                    <select
                      value={editingBanner.buttonLink || 'Todos'}
                      onChange={(e) => setEditingBanner({ ...editingBanner, buttonLink: e.target.value })}
                      className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    >
                      <option value="Todos">Todos os Produtos</option>
                      <option value="Maquiagem">Maquiagem</option>
                      <option value="Cosméticos">Cosméticos</option>
                      <option value="Acessórios">Acessórios</option>
                      <option value="Perfumes">Perfumes</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-[#FDF8F7]">
                    <input
                      type="checkbox"
                      checked={editingBanner.isActive ?? true}
                      onChange={(e) => setEditingBanner({ ...editingBanner, isActive: e.target.checked })}
                      className="rounded border-[#E8A09A] text-[#E8A09A]"
                    />
                    <span>Banner Ativo no Carrossel</span>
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
                    Salvar Banner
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
