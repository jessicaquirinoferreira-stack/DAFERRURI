import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Tag, 
  Truck, 
  MapPin, 
  MessageCircle, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { ShippingInfo, ViaCepResponse } from '../types';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    getCartSubtotal,
    getCartDiscount,
    settings,
    createOrder,
    showToast
  } = useStore();

  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  // Shipping & Customer Form
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
    recipientName: '',
    recipientPhone: '',
    shippingOption: 'sedex',
    shippingCost: 0
  });

  const [isLoadingCep, setIsLoadingCep] = useState(false);
  const [cepError, setCepError] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [completedOrderNumber, setCompletedOrderNumber] = useState('');
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);

  if (!isCartOpen) return null;

  const subtotal = getCartSubtotal();
  const discount = getCartDiscount();
  const isFreeShipping = subtotal >= settings.freeShippingThreshold;

  // Calculate dynamic shipping cost based on option
  let effectiveShippingCost = 0;
  if (isFreeShipping || shippingInfo.shippingOption === 'gratis') {
    effectiveShippingCost = 0;
  } else if (shippingInfo.shippingOption === 'sedex') {
    effectiveShippingCost = 24.90;
  } else if (shippingInfo.shippingOption === 'pac') {
    effectiveShippingCost = 14.90;
  } else if (shippingInfo.shippingOption === 'retirada') {
    effectiveShippingCost = 0;
  }

  const finalTotal = Math.max(0, subtotal - discount + effectiveShippingCost);

  // CEP Auto Lookup via ViaCEP API
  const handleCepChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    let formattedCep = rawValue;
    if (rawValue.length > 5) {
      formattedCep = `${rawValue.slice(0, 5)}-${rawValue.slice(5, 8)}`;
    }

    setShippingInfo((prev) => ({ ...prev, cep: formattedCep }));
    setCepError('');

    if (rawValue.length === 8) {
      setIsLoadingCep(true);
      try {
        const res = await fetch(`https://viacep.com.br/ws/${rawValue}/json/`);
        const data: ViaCepResponse = await res.json();

        if (data.erro) {
          setCepError('CEP não encontrado. Por favor, verifique o número.');
        } else {
          setShippingInfo((prev) => ({
            ...prev,
            street: data.logradouro || '',
            neighborhood: data.bairro || '',
            city: data.localidade || '',
            state: data.uf || '',
            shippingCost: isFreeShipping ? 0 : 24.90
          }));
          showToast('Endereço Localizado!', `${data.localidade} - ${data.uf}`, 'success');
        }
      } catch (err) {
        setCepError('Erro ao buscar CEP. Preencha o endereço manualmente.');
      } finally {
        setIsLoadingCep(false);
      }
    }
  };

  // Coupon Application
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const result = applyCoupon(couponInput);
    if (!result.success) {
      setCouponError(result.message);
    } else {
      setCouponInput('');
    }
  };

  // Finalize Order via WhatsApp
  const handleFinalizeOrder = async () => {
    // Validation
    if (!shippingInfo.recipientName.trim()) {
      showToast('Nome Obrigatório', 'Informe seu nome completo para a entrega.', 'error');
      return;
    }
    if (!shippingInfo.recipientPhone.trim() || shippingInfo.recipientPhone.replace(/\D/g, '').length < 10) {
      showToast('Telefone Obrigatório', 'Informe seu telefone WhatsApp com DDD.', 'error');
      return;
    }
    if (!shippingInfo.cep.trim() || !shippingInfo.street.trim() || !shippingInfo.number.trim()) {
      showToast('Endereço Incompleto', 'Preencha o CEP, rua e número de entrega.', 'error');
      return;
    }

    setIsSubmittingOrder(true);

    try {
      const fullAddress = `${shippingInfo.street}, Nº ${shippingInfo.number}${
        shippingInfo.complement ? ` - ${shippingInfo.complement}` : ''
      }, ${shippingInfo.neighborhood}, ${shippingInfo.city} - ${shippingInfo.state}, CEP: ${shippingInfo.cep}`;

      const orderItems = cart.map((item) => {
        const itemPrice = item.product.promoPrice !== undefined ? item.product.promoPrice : item.product.price;
        return {
          productId: item.product.id,
          productName: item.product.name,
          unitPrice: itemPrice,
          quantity: item.quantity,
          total: itemPrice * item.quantity,
          image: item.selectedImage || item.product.images[0]
        };
      });

      // Save order in Firestore & update stock
      const created = await createOrder({
        customerName: shippingInfo.recipientName,
        customerPhone: shippingInfo.recipientPhone,
        customerAddress: fullAddress,
        items: orderItems,
        subtotal,
        discount,
        couponCode: appliedCoupon ? appliedCoupon.code : undefined,
        shipping: effectiveShippingCost,
        shippingMethod: isFreeShipping 
          ? 'Frete Grátis DaFeruri' 
          : shippingInfo.shippingOption === 'sedex' 
          ? 'SEDEX Expresso' 
          : shippingInfo.shippingOption === 'pac'
          ? 'PAC Econômico'
          : 'Retirada na Loja',
        total: finalTotal,
        paymentMethod: 'WhatsApp / PIX / Cartão',
        status: 'Pendente',
        source: 'whatsapp',
        notes: orderNotes
      });

      setCompletedOrderNumber(created.orderNumber);

      // Build Beautiful Professional WhatsApp Message
      let itemsSummary = '';
      cart.forEach((item, idx) => {
        const price = item.product.promoPrice !== undefined ? item.product.promoPrice : item.product.price;
        itemsSummary += `\n ${idx + 1}. *${item.product.name}*\n    Qtd: ${item.quantity}x | Valor: R$ ${(price * item.quantity).toFixed(2).replace('.', ',')}`;
      });

      const message = [
        '✨ *NOVO PEDIDO DAFERURI* ✨',
        '━━━━━━━━━━━━━━━━━━━━',
        `📋 *Código:* #${created.orderNumber}`,
        `📅 *Data:* ${new Date().toLocaleDateString('pt-BR')}`,
        '',
        '👤 *DADOS DO CLIENTE:*',
        `• *Nome:* ${shippingInfo.recipientName}`,
        `• *WhatsApp:* ${shippingInfo.recipientPhone}`,
        '',
        '📍 *ENDEREÇO DE ENTREGA:*',
        fullAddress,
        '',
        `🛍️ *ITENS DO PEDIDO:*${itemsSummary}`,
        '━━━━━━━━━━━━━━━━━━━━',
        `💵 *Subtotal:* R$ ${subtotal.toFixed(2).replace('.', ',')}`,
        discount > 0 ? `🏷️ *Desconto (${appliedCoupon?.code}):* -R$ ${discount.toFixed(2).replace('.', ',')}` : '',
        `🚚 *Frete (${isFreeShipping ? 'Grátis' : shippingInfo.shippingOption.toUpperCase()}):* R$ ${effectiveShippingCost.toFixed(2).replace('.', ',')}`,
        `💎 *VALOR TOTAL:* R$ ${finalTotal.toFixed(2).replace('.', ',')}`,
        '━━━━━━━━━━━━━━━━━━━━',
        orderNotes ? `💬 *Observações:* ${orderNotes}\n━━━━━━━━━━━━━━━━━━━━\n` : '',
        'Gostaria de confirmar meu pedido e receber as opções de pagamento (PIX / Cartão). Aguardo o retorno! 💕'
      ].filter(Boolean).join('\n');

      const cleanWhatsAppNumber = settings.whatsappNumber.replace(/\D/g, '');
      const encodedMsg = encodeURIComponent(message);
      const waUrl = `https://wa.me/${cleanWhatsAppNumber}?text=${encodedMsg}`;

      // Open WhatsApp
      window.open(waUrl, '_blank');

      // Trigger Celebration Confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#E8A09A', '#F5C4BC', '#D48982', '#FFFFFF', '#FFD700']
      });

      clearCart();
      setStep('success');
    } catch (e) {
      console.error('Error completing order:', e);
      showToast('Erro ao processar', 'Tente novamente.', 'error');
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const handleClose = () => {
    setIsCartOpen(false);
    if (step === 'success') {
      setStep('cart');
    }
  };

  return (
    <AnimatePresence>
      <div 
        id="cart-drawer-overlay"
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
        onClick={handleClose}
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg bg-[#110D0D] border-l border-[#E8A09A]/30 h-full flex flex-col justify-between shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="p-5 border-b border-[#E8A09A]/20 flex items-center justify-between bg-[#140F0F]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#1C1616] border border-[#E8A09A]/40 flex items-center justify-center text-[#E8A09A]">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#FDF8F7]">
                  {step === 'cart' && 'Minha Sacola de Compras'}
                  {step === 'checkout' && 'Finalização & Entrega'}
                  {step === 'success' && 'Pedido Enviado com Sucesso!'}
                </h3>
                <span className="text-[11px] text-[#8A8A8A]">
                  {step === 'cart' && `${cart.length} produto(s) selecionado(s)`}
                  {step === 'checkout' && 'Preencha seus dados para entrega'}
                  {step === 'success' && `Pedido #${completedOrderNumber}`}
                </span>
              </div>
            </div>

            <button
              id="btn-close-cart"
              onClick={handleClose}
              className="p-2 rounded-full text-[#8A8A8A] hover:text-[#FFFFFF] hover:bg-[#1C1616] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {/* SUCCESS VIEW */}
            {step === 'success' && (
              <div className="text-center py-10 space-y-5">
                <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/10 border-2 border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-10 h-10 animate-bounce" />
                </div>

                <div className="space-y-2">
                  <h4 className="font-serif-luxury text-2xl font-bold text-rose-gold-metallic">
                    Pedido Enviado ao WhatsApp!
                  </h4>
                  <p className="text-sm text-[#8A8A8A] max-w-sm mx-auto leading-relaxed">
                    Sua mensagem formatada foi enviada para o WhatsApp oficial da <strong className="text-[#F5C4BC]">DaFeruri</strong>. Nossa equipe já está pronta para atendê-la!
                  </p>
                </div>

                <div className="bg-[#181212] border border-[#E8A09A]/25 rounded-2xl p-4 text-left space-y-2 max-w-sm mx-auto">
                  <div className="flex justify-between text-xs text-[#8A8A8A]">
                    <span>Número do Pedido:</span>
                    <strong className="text-[#FDF8F7]">#{completedOrderNumber}</strong>
                  </div>
                  <div className="flex justify-between text-xs text-[#8A8A8A]">
                    <span>Status:</span>
                    <span className="text-amber-400 font-semibold">Aguardando Confirmação</span>
                  </div>
                </div>

                <button
                  onClick={handleClose}
                  className="w-full py-3.5 rounded-xl bg-rose-gold-gradient text-[#0D0D0D] font-bold text-sm shadow-rose-gold hover:brightness-110 transition-all"
                >
                  Continuar Comprando
                </button>
              </div>
            )}

            {/* CART VIEW */}
            {step === 'cart' && (
              <>
                {cart.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#181212] border border-[#E8A09A]/20 flex items-center justify-center mx-auto text-[#8A8A8A]">
                      <ShoppingBag className="w-8 h-8 opacity-40" />
                    </div>
                    <p className="text-sm text-[#8A8A8A]">Sua sacola está vazia.</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="px-6 py-2.5 rounded-full bg-[#1C1616] text-[#E8A09A] border border-[#E8A09A]/40 text-xs font-semibold hover:bg-[#E8A09A] hover:text-[#0D0D0D] transition-all"
                    >
                      Explorar Vitrine
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => {
                      const itemPrice = item.product.promoPrice !== undefined ? item.product.promoPrice : item.product.price;
                      return (
                        <div
                          key={item.product.id}
                          className="bg-[#161111] border border-[#E8A09A]/20 rounded-2xl p-3 flex items-center gap-3.5 hover:border-[#E8A09A]/40 transition-colors"
                        >
                          <img
                            src={item.selectedImage || item.product.images[0]}
                            alt={item.product.name}
                            className="w-16 h-16 rounded-xl object-cover bg-[#1A1414] border border-[#E8A09A]/20 flex-shrink-0"
                          />

                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-semibold text-[#FDF8F7] truncate">
                              {item.product.name}
                            </h4>
                            <span className="text-[11px] font-medium text-[#E8A09A] block mt-0.5">
                              R$ {itemPrice.toFixed(2).replace('.', ',')} un.
                            </span>

                            {/* Quantity buttons */}
                            <div className="flex items-center gap-2 mt-2">
                              <div className="flex items-center border border-[#E8A09A]/30 rounded-lg bg-[#110D0D]">
                                <button
                                  onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                                  className="p-1 text-[#8A8A8A] hover:text-[#FDF8F7]"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2 text-xs font-semibold text-[#FDF8F7]">{item.quantity}</span>
                                <button
                                  onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                                  className="p-1 text-[#8A8A8A] hover:text-[#FDF8F7]"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <button
                                onClick={() => removeFromCart(item.product.id)}
                                className="text-[#8A8A8A] hover:text-red-400 p-1 transition-colors"
                                title="Remover item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="text-xs font-bold text-rose-gold-metallic">
                              R$ {(itemPrice * item.quantity).toFixed(2).replace('.', ',')}
                            </span>
                          </div>
                        </div>
                      );
                    })}

                    {/* Coupon Box */}
                    <div className="pt-3">
                      {appliedCoupon ? (
                        <div className="bg-[#191313] border border-emerald-500/40 rounded-xl p-3 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Tag className="w-4 h-4 text-emerald-400" />
                            <div>
                              <span className="text-xs font-bold text-emerald-400">Cupom {appliedCoupon.code}</span>
                              <p className="text-[10px] text-[#8A8A8A]">
                                {appliedCoupon.discountType === 'percent' 
                                  ? `${appliedCoupon.discountValue}% de desconto aplicado` 
                                  : `R$ ${appliedCoupon.discountValue.toFixed(2)} de desconto`}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={removeCoupon}
                            className="text-xs text-rose-400 hover:underline"
                          >
                            Remover
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleApplyCoupon} className="space-y-1">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={couponInput}
                              onChange={(e) => setCouponInput(e.target.value)}
                              placeholder="Código de cupom (ex: BEMVINDA10)"
                              className="flex-1 bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] placeholder-[#8A8A8A] focus:outline-none focus:border-[#E8A09A]"
                            />
                            <button
                              type="submit"
                              className="px-4 py-2 rounded-xl bg-[#1C1616] text-[#F5C4BC] border border-[#E8A09A]/40 text-xs font-semibold hover:bg-[#E8A09A] hover:text-[#0D0D0D] transition-all"
                            >
                              Aplicar
                            </button>
                          </div>
                          {couponError && <p className="text-[11px] text-rose-400">{couponError}</p>}
                        </form>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* CHECKOUT & DELIVERY VIEW */}
            {step === 'checkout' && (
              <div className="space-y-4">
                <div className="bg-[#161111] border border-[#E8A09A]/25 rounded-2xl p-4 space-y-3.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#E8A09A] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Dados para Entrega
                  </h4>

                  {/* Name & Phone */}
                  <div className="space-y-2">
                    <div>
                      <label className="block text-[11px] text-[#8A8A8A] mb-1">Nome Completo *</label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.recipientName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, recipientName: e.target.value })}
                        placeholder="Seu nome completo"
                        className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-[#8A8A8A] mb-1">Telefone WhatsApp com DDD *</label>
                      <input
                        type="tel"
                        required
                        value={shippingInfo.recipientPhone}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, recipientPhone: e.target.value })}
                        placeholder="(11) 99999-8888"
                        className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                      />
                    </div>
                  </div>

                  {/* CEP with automatic lookup */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] text-[#8A8A8A]">CEP (busca automática) *</label>
                      {isLoadingCep && (
                        <span className="text-[10px] text-[#E8A09A] flex items-center gap-1">
                          <Loader2 className="w-3 h-3 animate-spin" /> Buscando endereço...
                        </span>
                      )}
                    </div>
                    <input
                      type="text"
                      maxLength={9}
                      value={shippingInfo.cep}
                      onChange={handleCepChange}
                      placeholder="00000-000"
                      className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                    />
                    {cepError && <p className="text-[11px] text-rose-400 mt-1">{cepError}</p>}
                  </div>

                  {/* Street & Number */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="block text-[11px] text-[#8A8A8A] mb-1">Rua / Avenida *</label>
                      <input
                        type="text"
                        value={shippingInfo.street}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, street: e.target.value })}
                        placeholder="Rua das Flores"
                        className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#8A8A8A] mb-1">Número *</label>
                      <input
                        type="text"
                        value={shippingInfo.number}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, number: e.target.value })}
                        placeholder="123"
                        className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                      />
                    </div>
                  </div>

                  {/* Complement & Neighborhood */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-[#8A8A8A] mb-1">Complemento</label>
                      <input
                        type="text"
                        value={shippingInfo.complement}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, complement: e.target.value })}
                        placeholder="Apto 42, Bloco B"
                        className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#8A8A8A] mb-1">Bairro *</label>
                      <input
                        type="text"
                        value={shippingInfo.neighborhood}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, neighborhood: e.target.value })}
                        placeholder="Centro"
                        className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                      />
                    </div>
                  </div>

                  {/* City & State */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="block text-[11px] text-[#8A8A8A] mb-1">Cidade *</label>
                      <input
                        type="text"
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                        placeholder="São Paulo"
                        className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#8A8A8A] mb-1">UF *</label>
                      <input
                        type="text"
                        maxLength={2}
                        value={shippingInfo.state}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value.toUpperCase() })}
                        placeholder="SP"
                        className="w-full bg-[#110D0D] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                      />
                    </div>
                  </div>
                </div>

                {/* Shipping Option Selector */}
                <div className="bg-[#161111] border border-[#E8A09A]/25 rounded-2xl p-4 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#E8A09A] flex items-center gap-1.5 mb-2">
                    <Truck className="w-3.5 h-3.5" /> Opção de Envio
                  </h4>

                  {isFreeShipping ? (
                    <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-emerald-400" />
                        <span className="font-semibold text-emerald-300">Frete Grátis Especial DaFeruri</span>
                      </div>
                      <span className="font-bold text-emerald-400">GRÁTIS</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setShippingInfo({ ...shippingInfo, shippingOption: 'sedex' })}
                        className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                          shippingInfo.shippingOption === 'sedex'
                            ? 'bg-[#1F1717] border-[#E8A09A] text-[#FDF8F7]'
                            : 'bg-[#110D0D] border-[#E8A09A]/20 text-[#8A8A8A]'
                        }`}
                      >
                        <div className="font-semibold text-[#F5C4BC]">SEDEX Expresso</div>
                        <div className="text-[10px] text-[#8A8A8A]">1 a 3 dias úteis</div>
                        <div className="font-bold text-[#E8A09A] mt-1">R$ 24,90</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShippingInfo({ ...shippingInfo, shippingOption: 'pac' })}
                        className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                          shippingInfo.shippingOption === 'pac'
                            ? 'bg-[#1F1717] border-[#E8A09A] text-[#FDF8F7]'
                            : 'bg-[#110D0D] border-[#E8A09A]/20 text-[#8A8A8A]'
                        }`}
                      >
                        <div className="font-semibold text-[#F5C4BC]">PAC Econômico</div>
                        <div className="text-[10px] text-[#8A8A8A]">4 a 8 dias úteis</div>
                        <div className="font-bold text-[#E8A09A] mt-1">R$ 14,90</div>
                      </button>
                    </div>
                  )}
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-[11px] text-[#8A8A8A] mb-1">Observações do Pedido (opcional)</label>
                  <textarea
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    rows={2}
                    placeholder="Ex: Embrulho para presente, ponto de referência..."
                    className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl px-3 py-2 text-xs text-[#FDF8F7] focus:outline-none focus:border-[#E8A09A]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Footer Summary & Action Button */}
          {step !== 'success' && cart.length > 0 && (
            <div className="p-5 bg-[#140F0F] border-t border-[#E8A09A]/20 space-y-3">
              {/* Financial Breakdown */}
              <div className="space-y-1.5 text-xs text-[#8A8A8A]">
                <div className="flex justify-between">
                  <span>Subtotal dos produtos:</span>
                  <span className="text-[#FDF8F7]">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Desconto ({appliedCoupon?.code}):</span>
                    <span>- R$ {discount.toFixed(2).replace('.', ',')}</span>
                  </div>
                )}

                {step === 'checkout' && (
                  <div className="flex justify-between">
                    <span>Frete:</span>
                    <span className={effectiveShippingCost === 0 ? 'text-emerald-400 font-semibold' : 'text-[#FDF8F7]'}>
                      {effectiveShippingCost === 0 ? 'Grátis' : `R$ ${effectiveShippingCost.toFixed(2).replace('.', ',')}`}
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-base font-bold text-[#FDF8F7] pt-2 border-t border-[#E8A09A]/15">
                  <span>Total a Pagar:</span>
                  <span className="text-rose-gold-metallic text-lg">
                    R$ {finalTotal.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              {step === 'cart' ? (
                <button
                  id="btn-go-to-checkout"
                  onClick={() => setStep('checkout')}
                  className="w-full py-3.5 rounded-xl bg-rose-gold-gradient text-[#0D0D0D] font-bold text-sm shadow-rose-gold hover:brightness-110 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <span>Continuar para Entrega</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="space-y-2">
                  <button
                    id="btn-finalize-whatsapp-order"
                    onClick={handleFinalizeOrder}
                    disabled={isSubmittingOrder}
                    className="w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#0D0D0D] font-bold text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    {isSubmittingOrder ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-black" />
                        <span>Gerando Pedido...</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-5 h-5 fill-black text-[#25D366]" />
                        <span>Finalizar Pedido no WhatsApp</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setStep('cart')}
                    className="w-full py-2 text-xs text-[#8A8A8A] hover:text-[#FDF8F7] text-center"
                  >
                    ← Voltar para a sacola
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
