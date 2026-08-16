import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product, ProductCategory } from '../../types';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Sparkles, 
  Check, 
  X, 
  Image as ImageIcon, 
  AlertCircle,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AdminProducts: React.FC = () => {
  const { 
    products, 
    saveProduct, 
    deleteProduct, 
    toggleProductHighlight, 
    toggleProductStatus 
  } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCat, setFilterCat] = useState<string>('Todos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [newImageUrl, setNewImageUrl] = useState('');

  const categories: ProductCategory[] = ['Maquiagem', 'Cosméticos', 'Acessórios', 'Perfumes'];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (p.sku && p.sku.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCat = filterCat === 'Todos' || p.category === filterCat;
    return matchesSearch && matchesCat;
  });

  const handleOpenAdd = () => {
    setEditingProduct({
      name: '',
      description: '',
      price: 0,
      promoPrice: undefined,
      category: 'Maquiagem',
      stock: 10,
      isActive: true,
      isFeatured: false,
      images: ['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop'],
      sku: `DF-${Math.floor(1000 + Math.random() * 9000)}`
    });
    setNewImageUrl('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct({ ...product });
    setNewImageUrl('');
    setIsModalOpen(true);
  };

  const handleAddImage = () => {
    if (!newImageUrl.trim()) return;
    const currentImages = editingProduct?.images || [];
    setEditingProduct({
      ...editingProduct,
      images: [...currentImages, newImageUrl.trim()]
    });
    setNewImageUrl('');
  };

  const handleRemoveImage = (index: number) => {
    const currentImages = editingProduct?.images || [];
    setEditingProduct({
      ...editingProduct,
      images: currentImages.filter((_, idx) => idx !== index)
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct?.name || editingProduct.price === undefined) return;

    await saveProduct(editingProduct as any);
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header & Search Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-luxury text-xl font-bold text-[#FDF8F7]">
            Gerenciar Vitrine de Produtos ({products.length})
          </h2>
          <p className="text-xs text-[#8A8A8A]">
            Adicione, edite e gerencie o estoque e fotos dos produtos da DaFeruri.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-xl bg-rose-gold-gradient text-[#0D0D0D] font-bold text-xs shadow-rose-gold-sm hover:brightness-110 flex items-center justify-center gap-1.5 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Produto</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl p-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-[#8A8A8A] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nome, SKU ou categoria..."
            className="w-full bg-[#110D0D] border border-[#E8A09A]/20 rounded-xl pl-9 pr-3 py-2 text-xs text-[#FDF8F7] placeholder-[#8A8A8A] focus:outline-none focus:border-[#E8A09A]"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto">
          {['Todos', ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                filterCat === cat
                  ? 'bg-rose-gold-gradient text-[#0D0D0D] font-semibold'
                  : 'bg-[#181212] text-[#8A8A8A] hover:text-[#FDF8F7]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E8A09A]/15 bg-[#181212] text-[#8A8A8A]">
                <th className="py-3.5 px-4 font-medium">Produto & Fotos</th>
                <th className="py-3.5 px-4 font-medium">Categoria</th>
                <th className="py-3.5 px-4 font-medium">Preço Normal</th>
                <th className="py-3.5 px-4 font-medium">Preço Promo</th>
                <th className="py-3.5 px-4 font-medium">Estoque</th>
                <th className="py-3.5 px-4 font-medium">Destaque</th>
                <th className="py-3.5 px-4 font-medium">Status</th>
                <th className="py-3.5 px-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8A09A]/10">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-[#8A8A8A]">
                    Nenhum produto encontrado com os filtros atuais.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-[#1A1414] transition-colors">
                    
                    {/* Image and Name */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images[0] || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop'}
                          alt={product.name}
                          className="w-11 h-11 rounded-lg object-cover bg-[#1F1717] border border-[#E8A09A]/20 flex-shrink-0"
                        />
                        <div>
                          <h4 className="font-semibold text-[#FDF8F7] max-w-[200px] truncate">
                            {product.name}
                          </h4>
                          <span className="text-[10px] text-[#8A8A8A]">
                            SKU: {product.sku || 'N/A'} • {product.images.length} foto(s)
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-[#1C1616] border border-[#E8A09A]/20 text-[#E8A09A] font-medium text-[10.5px]">
                        {product.category}
                      </span>
                    </td>

                    {/* Regular Price */}
                    <td className="py-3 px-4 text-[#FDF8F7] font-medium">
                      R$ {product.price.toFixed(2).replace('.', ',')}
                    </td>

                    {/* Promo Price */}
                    <td className="py-3 px-4">
                      {product.promoPrice !== undefined ? (
                        <span className="text-emerald-400 font-bold">
                          R$ {product.promoPrice.toFixed(2).replace('.', ',')}
                        </span>
                      ) : (
                        <span className="text-[#8A8A8A]">-</span>
                      )}
                    </td>

                    {/* Stock */}
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        product.stock <= 0 
                          ? 'bg-red-950 text-red-400 border border-red-500/30' 
                          : product.stock <= 5 
                          ? 'bg-amber-950 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                      }`}>
                        {product.stock} un.
                      </span>
                    </td>

                    {/* Highlight Toggle */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => toggleProductHighlight(product.id)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          product.isFeatured
                            ? 'bg-[#E8A09A]/20 border-[#E8A09A] text-[#E8A09A]'
                            : 'bg-[#181212] border-transparent text-[#8A8A8A] hover:text-[#FDF8F7]'
                        }`}
                        title={product.isFeatured ? 'Remover dos Destaques' : 'Destacar na Vitrine'}
                      >
                        <Sparkles className="w-4 h-4" />
                      </button>
                    </td>

                    {/* Status Active Toggle */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => toggleProductStatus(product.id)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold transition-colors ${
                          product.isActive
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                        }`}
                      >
                        {product.isActive ? (
                          <>
                            <Eye className="w-3 h-3" /> Ativo
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3" /> Pausado
                          </>
                        )}
                      </button>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(product)}
                          className="p-1.5 rounded-lg bg-[#1F1717] hover:bg-[#E8A09A]/20 text-[#E8A09A] border border-[#E8A09A]/30 transition-colors"
                          title="Editar Produto"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Deseja realmente excluir "${product.name}"?`)) {
                              deleteProduct(product.id);
                            }
                          }}
                          className="p-1.5 rounded-lg bg-[#1F1717] hover:bg-red-500/20 text-rose-400 border border-rose-500/30 transition-colors"
                          title="Excluir Produto"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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

      {/* Add / Edit Product Modal */}
      <AnimatePresence>
        {isModalOpen && editingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#110D0D] border border-[#E8A09A]/40 rounded-3xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#E8A09A]/20 pb-3">
                <h3 className="font-serif-luxury text-lg font-bold text-[#FDF8F7]">
                  {editingProduct.id ? 'Editar Produto' : 'Cadastrar Novo Produto'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 text-[#8A8A8A] hover:text-[#FDF8F7]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1">Nome do Produto *</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    placeholder="Ex: Batom Matte Velvet Rose"
                    className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                  />
                </div>

                {/* Category & SKU */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1">Categoria *</label>
                    <select
                      value={editingProduct.category || 'Maquiagem'}
                      onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value as ProductCategory })}
                      className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    >
                      {categories.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1">Código / SKU</label>
                    <input
                      type="text"
                      value={editingProduct.sku || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                      placeholder="DF-001"
                      className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    />
                  </div>
                </div>

                {/* Prices & Stock */}
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1">Preço Normal (R$) *</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={editingProduct.price ?? ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                      placeholder="89.90"
                      className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1">Preço Promo (R$)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={editingProduct.promoPrice ?? ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, promoPrice: e.target.value ? parseFloat(e.target.value) : undefined })}
                      placeholder="69.90"
                      className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1">Estoque Disponível *</label>
                    <input
                      type="number"
                      required
                      value={editingProduct.stock ?? 0}
                      onChange={(e) => setEditingProduct({ ...editingProduct, stock: parseInt(e.target.value) || 0 })}
                      placeholder="20"
                      className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1">Descrição & Detalhes</label>
                  <textarea
                    rows={3}
                    value={editingProduct.description || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                    placeholder="Descreva os benefícios, composição e modo de uso..."
                    className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                  />
                </div>

                {/* Multi-Photo Manager */}
                <div className="space-y-2 border-t border-[#E8A09A]/20 pt-3">
                  <label className="block text-xs font-semibold text-[#F5C4BC]">
                    Galeria de Fotos do Produto ({editingProduct.images?.length || 0})
                  </label>
                  
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      placeholder="Cole o link HTTPS da foto (ex: https://...)"
                      className="flex-1 bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    />
                    <button
                      type="button"
                      onClick={handleAddImage}
                      className="px-4 py-2 rounded-xl bg-[#1F1717] text-[#E8A09A] border border-[#E8A09A]/40 text-xs font-semibold hover:bg-[#E8A09A] hover:text-[#0D0D0D] transition-colors"
                    >
                      Adicionar Foto
                    </button>
                  </div>

                  {/* Images Preview Grid */}
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 pt-2">
                    {editingProduct.images?.map((url, idx) => (
                      <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-[#E8A09A]/30 group bg-[#181212]">
                        <img src={url} alt={`Foto ${idx}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1 right-1 p-1 rounded-full bg-black/80 text-rose-400 hover:bg-rose-600 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <X className="w-3 h-3" />
                        </button>
                        {idx === 0 && (
                          <span className="absolute bottom-1 left-1 px-1 py-0.2 bg-black/80 text-[8.5px] font-bold text-[#E8A09A] rounded">
                            Principal
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Flags: Featured & Active */}
                <div className="flex items-center gap-6 border-t border-[#E8A09A]/20 pt-3">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-[#FDF8F7]">
                    <input
                      type="checkbox"
                      checked={editingProduct.isFeatured || false}
                      onChange={(e) => setEditingProduct({ ...editingProduct, isFeatured: e.target.checked })}
                      className="rounded border-[#E8A09A] text-[#E8A09A] focus:ring-0"
                    />
                    <span>✨ Destacar este produto na página inicial</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-xs text-[#FDF8F7]">
                    <input
                      type="checkbox"
                      checked={editingProduct.isActive ?? true}
                      onChange={(e) => setEditingProduct({ ...editingProduct, isActive: e.target.checked })}
                      className="rounded border-[#E8A09A] text-[#E8A09A] focus:ring-0"
                    />
                    <span>Produto ativo para venda</span>
                  </label>
                </div>

                {/* Submit button */}
                <div className="flex items-center justify-end gap-3 pt-3">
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
                    Salvar Produto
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
