import React, { useState } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Eye, Sparkles, Check, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setSelectedProductForModal, setIsCartOpen } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const hasPromo = product.promoPrice !== undefined && product.promoPrice < product.price;
  const currentPrice = hasPromo ? product.promoPrice! : product.price;
  const discountPercent = hasPromo ? Math.round(((product.price - product.promoPrice!) / product.price) * 100) : 0;
  const isOutOfStock = product.stock <= 0;

  const mainImage = product.images[0] || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop';
  const hoverImage = product.images[1] || mainImage;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(product, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  return (
    <motion.div
      id={`product-card-${product.id}`}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setSelectedProductForModal(product)}
      className="group relative bg-[#130F0F] rounded-2xl border border-[#E8A09A]/20 hover:border-[#E8A09A]/70 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-lg hover:shadow-rose-gold-sm cursor-pointer"
    >
      {/* Top Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#1A1414]">
        <img
          src={isHovered && hoverImage ? hoverImage : mainImage}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {product.isFeatured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-gold-gradient text-[#0D0D0D] font-bold text-[10.5px] shadow-md tracking-wider uppercase">
              <Sparkles className="w-3 h-3" /> Destaque
            </span>
          )}
          {hasPromo && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-rose-600/90 text-white font-bold text-[10px] shadow-md">
              -{discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Stock Badge */}
        <div className="absolute bottom-2.5 left-2.5 z-10">
          {isOutOfStock ? (
            <span className="px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-sm border border-red-500/40 text-red-400 text-[10px] font-medium">
              Esgotado
            </span>
          ) : product.stock <= 5 ? (
            <span className="px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-sm border border-amber-500/40 text-amber-300 text-[10px] font-medium">
              Últimas {product.stock} un.
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-sm border border-[#E8A09A]/30 text-[#F5C4BC] text-[9.5px]">
              Pronta Entrega
            </span>
          )}
        </div>

        {/* Quick View Floating Overlay on Hover */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <div className="px-3.5 py-1.5 rounded-full bg-[#111111]/90 border border-[#E8A09A] text-[#FDF8F7] text-xs font-medium flex items-center gap-1.5 shadow-md">
            <Eye className="w-3.5 h-3.5 text-[#E8A09A]" />
            <span>Ver Detalhes</span>
          </div>
        </div>
      </div>

      {/* Product Content Information */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-medium tracking-wide uppercase text-[#E8A09A]/80 mb-1 block">
            {product.category}
          </span>
          <h3 className="font-serif-luxury text-base sm:text-lg font-semibold text-[#FDF8F7] line-clamp-2 leading-snug group-hover:text-[#F5C4BC] transition-colors">
            {product.name}
          </h3>
        </div>

        {/* Pricing Section */}
        <div className="mt-4 pt-3 border-t border-[#E8A09A]/15">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-lg sm:text-xl font-bold text-rose-gold-metallic">
              R$ {currentPrice.toFixed(2).replace('.', ',')}
            </span>
            {hasPromo && (
              <span className="text-xs text-[#8A8A8A] line-through">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              id={`btn-add-cart-${product.id}`}
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 ${
                isOutOfStock
                  ? 'bg-[#1F1717] text-[#8A8A8A] cursor-not-allowed'
                  : addedAnimation
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-[#1C1616] text-[#F5C4BC] border border-[#E8A09A]/40 hover:bg-[#E8A09A] hover:text-[#0D0D0D] hover:border-[#E8A09A]'
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Adicionado!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>+ Carrinho</span>
                </>
              )}
            </button>

            <button
              id={`btn-buy-now-${product.id}`}
              onClick={handleBuyNow}
              disabled={isOutOfStock}
              className={`py-2 px-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isOutOfStock
                  ? 'bg-[#1A1414] text-[#8A8A8A] cursor-not-allowed'
                  : 'bg-rose-gold-gradient text-[#0D0D0D] hover:brightness-110 shadow-rose-gold-sm'
              }`}
            >
              Comprar
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
