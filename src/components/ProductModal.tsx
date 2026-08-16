import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  X, 
  ShoppingBag, 
  MessageCircle, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck, 
  Truck, 
  Plus, 
  Minus,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductModal: React.FC = () => {
  const { 
    selectedProductForModal, 
    setSelectedProductForModal, 
    addToCart, 
    setIsCartOpen,
    settings 
  } = useStore();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedSuccess, setAddedSuccess] = useState(false);

  if (!selectedProductForModal) return null;

  const product = selectedProductForModal;
  const images = product.images.length > 0 
    ? product.images 
    : ['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop'];

  const hasPromo = product.promoPrice !== undefined && product.promoPrice < product.price;
  const currentPrice = hasPromo ? product.promoPrice! : product.price;
  const discountPercent = hasPromo ? Math.round(((product.price - product.promoPrice!) / product.price) * 100) : 0;
  const isOutOfStock = product.stock <= 0;

  const handleClose = () => {
    setSelectedProductForModal(null);
    setActiveImageIndex(0);
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity, images[activeImageIndex]);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 1500);
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity, images[activeImageIndex]);
    handleClose();
    setIsCartOpen(true);
  };

  const handleWhatsAppInquiry = () => {
    const cleanPhone = settings.whatsappNumber.replace(/\D/g, '');
    const message = encodeURIComponent(
      `Olá DaFeruri! ✨ Gostaria de tirar uma dúvida sobre o produto *${product.name}* (Ref: ${product.sku || product.id}).\nPreço: R$ ${currentPrice.toFixed(2)}`
    );
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div 
        id="product-detail-modal-backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
        onClick={handleClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-[#110D0D] border border-[#E8A09A]/40 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8"
        >
          {/* Close button */}
          <button
            id="btn-close-product-modal"
            onClick={handleClose}
            className="absolute top-5 right-5 z-20 p-2 rounded-full bg-[#1C1616] text-[#8A8A8A] hover:text-[#FFFFFF] hover:bg-[#E8A09A]/20 transition-all"
            aria-label="Fechar detalhes"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Gallery Section */}
            <div className="space-y-4">
              {/* Main Preview */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#181212] border border-[#E8A09A]/25">
                <img
                  src={images[activeImageIndex] || images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center transition-all duration-300"
                />

                {/* Gallery Nav Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-[#E8A09A] text-white hover:text-black transition-all"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setActiveImageIndex((prev) => (prev + 1) % images.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-[#E8A09A] text-white hover:text-black transition-all"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                {/* Badge */}
                {product.isFeatured && (
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-rose-gold-gradient text-[#0D0D0D] font-bold text-xs flex items-center gap-1 shadow-md uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" /> Destaque
                  </div>
                )}
              </div>

              {/* Thumbnails Row */}
              {images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-1">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                        activeImageIndex === idx
                          ? 'border-[#E8A09A] scale-105 shadow-rose-gold-sm'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details Section */}
            <div className="flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#E8A09A]">
                    {product.category}
                  </span>
                  {product.sku && (
                    <span className="text-[11px] text-[#8A8A8A]">
                      SKU: {product.sku}
                    </span>
                  )}
                </div>

                <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#FDF8F7] leading-tight mb-3">
                  {product.name}
                </h2>

                {/* Price Display */}
                <div className="flex items-baseline gap-3 my-4">
                  <span className="text-3xl font-bold text-rose-gold-metallic">
                    R$ {currentPrice.toFixed(2).replace('.', ',')}
                  </span>
                  {hasPromo && (
                    <>
                      <span className="text-base text-[#8A8A8A] line-through">
                        R$ {product.price.toFixed(2).replace('.', ',')}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-rose-600/90 text-white font-bold text-xs">
                        -{discountPercent}% OFF
                      </span>
                    </>
                  )}
                </div>

                {/* Stock Indicator */}
                <div className="mb-4">
                  {isOutOfStock ? (
                    <p className="text-xs font-medium text-red-400">❌ Produto indisponível no estoque no momento.</p>
                  ) : (
                    <p className="text-xs font-medium text-emerald-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Em estoque: {product.stock} unidades prontas para envio
                    </p>
                  )}
                </div>

                {/* Description */}
                <div className="border-t border-[#E8A09A]/20 pt-4 mb-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F5C4BC] mb-2">
                    Descrição & Benefícios
                  </h4>
                  <p className="text-sm text-[#8A8A8A] leading-relaxed whitespace-pre-line">
                    {product.description || 'Produto com acabamento impecável e fórmula de alta qualidade desenvolvida para valorizar sua beleza natural.'}
                  </p>
                </div>

                {/* Quantity Selector */}
                {!isOutOfStock && (
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-xs font-medium text-[#FDF8F7]">Quantidade:</span>
                    <div className="flex items-center border border-[#E8A09A]/30 rounded-xl bg-[#181212] overflow-hidden">
                      <button
                        onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                        className="p-2 text-[#8A8A8A] hover:text-[#FDF8F7] hover:bg-[#201818] transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-xs font-semibold text-[#FDF8F7]">{quantity}</span>
                      <button
                        onClick={() => setQuantity((prev) => Math.min(product.stock, prev + 1))}
                        className="p-2 text-[#8A8A8A] hover:text-[#FDF8F7] hover:bg-[#201818] transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={isOutOfStock}
                    className={`py-3.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                      isOutOfStock
                        ? 'bg-[#1C1616] text-[#8A8A8A] cursor-not-allowed'
                        : addedSuccess
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#1C1616] text-[#F5C4BC] border border-[#E8A09A]/50 hover:bg-[#E8A09A] hover:text-[#0D0D0D]'
                    }`}
                  >
                    {addedSuccess ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Adicionado!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Adicionar ao Carrinho</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleBuyNow}
                    disabled={isOutOfStock}
                    className={`py-3.5 px-4 rounded-xl text-sm font-bold transition-all ${
                      isOutOfStock
                        ? 'bg-[#1C1616] text-[#8A8A8A] cursor-not-allowed'
                        : 'bg-rose-gold-gradient text-[#0D0D0D] hover:brightness-110 shadow-rose-gold'
                    }`}
                  >
                    Comprar Agora
                  </button>
                </div>

                {/* Direct WhatsApp Trigger */}
                <button
                  onClick={handleWhatsAppInquiry}
                  className="w-full py-2.5 rounded-xl bg-[#142318] hover:bg-[#183120] text-emerald-300 border border-emerald-500/30 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Dúvidas? Fale direto no WhatsApp com nossa especialista</span>
                </button>

                {/* Trust Badges */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E8A09A]/15 text-[11px] text-[#8A8A8A]">
                  <div className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#E8A09A]" />
                    <span>Envio Rápido e Seguro</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E8A09A]" />
                    <span>Garantia 100% Original</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
