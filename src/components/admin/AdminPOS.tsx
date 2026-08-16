import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product, PaymentMethod } from '../../types';
import { 
  Search, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  QrCode, 
  Banknote, 
  CheckCircle2, 
  Printer, 
  Receipt, 
  RefreshCw,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface POSCartItem {
  product: Product;
  quantity: number;
}

export const AdminPOS: React.FC = () => {
  const { products, createOrder, showToast } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [posCart, setPosCart] = useState<POSCartItem[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('PIX');
  const [cashGiven, setCashGiven] = useState<string>('');
  const [discountValue, setDiscountValue] = useState<number>(0);
  const [isFinishing, setIsFinishing] = useState(false);
  const [lastReceipt, setLastReceipt] = useState<any | null>(null);

  const categories = ['Todos', 'Maquiagem', 'Cosméticos', 'Acessórios', 'Perfumes'];

  // Filter available products
  const availableProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (p.sku && p.sku.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCat = selectedCategory === 'Todos' || p.category === selectedCategory;
    return p.isActive && matchesSearch && matchesCat;
  });

  const handleAddToCart = (product: Product) => {
    if (product.stock <= 0) {
      showToast('Sem Estoque', 'Este produto está esgotado.', 'error');
      return;
    }

    setPosCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          showToast('Limite Atingido', `Estoque máximo: ${product.stock} un.`, 'error');
          return prev;
        }
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, newQty: number) => {
    if (newQty <= 0) {
      setPosCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    const product = products.find((p) => p.id === productId);
    if (product && newQty > product.stock) {
      showToast('Limite de Estoque', `Disponível apenas ${product.stock} un.`, 'error');
      return;
    }
    setPosCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (productId: string) => {
    setPosCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const subtotal = posCart.reduce((sum, item) => {
    const price = item.product.promoPrice !== undefined ? item.product.promoPrice : item.product.price;
    return sum + price * item.quantity;
  }, 0);

  const total = Math.max(0, subtotal - discountValue);

  // Cash change calculation
  const cashGivenNum = parseFloat(cashGiven) || 0;
  const changeDue = Math.max(0, cashGivenNum - total);

  // Finalize POS Sale
  const handleFinalizeSale = async () => {
    if (posCart.length === 0) {
      showToast('Carrinho Vazio', 'Adicione produtos para finalizar.', 'error');
      return;
    }

    if (paymentMethod === 'Dinheiro' && cashGivenNum < total) {
      showToast('Valor Insuficiente', 'O valor em dinheiro informado é menor que o total.', 'error');
      return;
    }

    setIsFinishing(true);

    try {
      const orderItems = posCart.map((item) => {
        const itemPrice = item.product.promoPrice !== undefined ? item.product.promoPrice : item.product.price;
        return {
          productId: item.product.id,
          productName: item.product.name,
          unitPrice: itemPrice,
          quantity: item.quantity,
          total: itemPrice * item.quantity,
          image: item.product.images[0]
        };
      });

      const orderData = {
        customerName: customerName.trim() || 'Cliente Balcão',
        customerPhone: customerPhone.trim() || 'Balcão / Presencial',
        customerAddress: 'Venda Presencial na Loja',
        items: orderItems,
        subtotal,
        discount: discountValue,
        shipping: 0,
        shippingMethod: 'Retirada / Balcão',
        total,
        paymentMethod,
        status: 'Entregue' as const,
        source: 'pos' as const,
        notes: `PDV Loja Física • Pago via ${paymentMethod}`
      };

      const created = await createOrder(orderData);

      setLastReceipt({
        orderNumber: created.orderNumber,
        date: new Date(),
        items: orderItems,
        subtotal,
        discount: discountValue,
        total,
        paymentMethod,
        cashGiven: cashGivenNum,
        changeDue,
        customerName: customerName.trim() || 'Cliente Balcão'
      });

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#E8A09A', '#F5C4BC', '#FFFFFF']
      });

      // Clear cart
      setPosCart([]);
      setCustomerName('');
      setCustomerPhone('');
      setCashGiven('');
      setDiscountValue(0);
      showToast('Venda Finalizada!', `Pedido #${created.orderNumber} registrado no sistema.`, 'success');
    } catch (err) {
      console.error(err);
      showToast('Erro ao gravar venda', 'Verifique a conexão.', 'error');
    } finally {
      setIsFinishing(false);
    }
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-luxury text-xl font-bold text-[#FDF8F7] flex items-center gap-2">
            <span>Frente de Caixa (PDV Balcão)</span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
              Online & Integrado
            </span>
          </h2>
          <p className="text-xs text-[#8A8A8A]">
            Realize vendas rápidas no balcão com baixa automática no estoque do catálogo em tempo real.
          </p>
        </div>

        {lastReceipt && (
          <button
            onClick={() => setLastReceipt(null)}
            className="px-3 py-1.5 rounded-xl bg-[#181212] border border-[#E8A09A]/30 text-xs text-[#F5C4BC] hover:bg-[#201818] transition-all flex items-center gap-1.5 self-start"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Nova Venda</span>
          </button>
        )}
      </div>

      {/* POS Screen Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Product Selector Catalog (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Search & Category Pills */}
          <div className="bg-[#140F0F] border border-[#E8A09A]/20 rounded-2xl p-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#8A8A8A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nome do produto ou SKU..."
                className="w-full bg-[#110D0D] border border-[#E8A09A]/20 rounded-xl pl-9 pr-3 py-2 text-xs text-[#FDF8F7] placeholder-[#8A8A8A] focus:outline-none focus:border-[#E8A09A]"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? 'bg-rose-gold-gradient text-[#0D0D0D] font-bold'
                      : 'bg-[#181212] text-[#8A8A8A] hover:text-[#FDF8F7]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards Grid for Fast Selection */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[560px] overflow-y-auto pr-1">
            {availableProducts.map((p) => {
              const price = p.promoPrice !== undefined ? p.promoPrice : p.price;
              const isOut = p.stock <= 0;

              return (
                <button
                  key={p.id}
                  onClick={() => handleAddToCart(p)}
                  disabled={isOut}
                  className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all group ${
                    isOut
                      ? 'bg-[#140F0F] border-red-500/20 opacity-50 cursor-not-allowed'
                      : 'bg-[#140F0F] border-[#E8A09A]/20 hover:border-[#E8A09A] hover:bg-[#1A1414] active:scale-98'
                  }`}
                >
                  <div className="aspect-square w-full rounded-xl overflow-hidden bg-[#1C1616] mb-2">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                  </div>

                  <div>
                    <span className="text-[10px] text-[#E8A09A] uppercase tracking-wider block">
                      {p.category}
                    </span>
                    <h4 className="text-xs font-semibold text-[#FDF8F7] line-clamp-2 leading-tight">
                      {p.name}
                    </h4>
                  </div>

                  <div className="mt-2 pt-2 border-t border-[#E8A09A]/15 flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-gold-metallic">
                      R$ {price.toFixed(2).replace('.', ',')}
                    </span>
                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                      p.stock <= 5 ? 'text-amber-400 bg-amber-950/50' : 'text-[#8A8A8A]'
                    }`}>
                      {p.stock} un
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: POS Cart & Checkout Terminal (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="bg-[#140F0F] border border-[#E8A09A]/30 rounded-3xl p-5 shadow-2xl space-y-4">
            
            {/* Header & Customer Info */}
            <div className="border-b border-[#E8A09A]/20 pb-3">
              <h3 className="font-serif-luxury text-base font-bold text-[#FDF8F7] flex items-center justify-between">
                <span>Cupom Fiscal / Venda</span>
                <span className="text-xs font-normal text-[#E8A09A]">
                  {posCart.length} item(ns)
                </span>
              </h3>

              <div className="grid grid-cols-2 gap-2 mt-3">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nome do Cliente (opcional)"
                  className="bg-[#110D0D] border border-[#E8A09A]/20 rounded-xl px-2.5 py-1.5 text-xs text-[#FDF8F7] placeholder-[#8A8A8A] focus:outline-none focus:border-[#E8A09A]"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="WhatsApp do Cliente"
                  className="bg-[#110D0D] border border-[#E8A09A]/20 rounded-xl px-2.5 py-1.5 text-xs text-[#FDF8F7] placeholder-[#8A8A8A] focus:outline-none focus:border-[#E8A09A]"
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="max-h-[220px] overflow-y-auto space-y-2 pr-1">
              {posCart.length === 0 ? (
                <div className="py-8 text-center text-xs text-[#8A8A8A]">
                  Selecione produtos na vitrine ao lado para iniciar a venda.
                </div>
              ) : (
                posCart.map(({ product, quantity }) => {
                  const price = product.promoPrice !== undefined ? product.promoPrice : product.price;
                  return (
                    <div
                      key={product.id}
                      className="flex items-center justify-between bg-[#110D0D] p-2.5 rounded-xl border border-[#E8A09A]/15 text-xs"
                    >
                      <div className="flex-1 min-w-0 pr-2">
                        <div className="font-semibold text-[#FDF8F7] truncate">{product.name}</div>
                        <div className="text-[10px] text-[#8A8A8A]">
                          R$ {price.toFixed(2)} x {quantity} = R$ {(price * quantity).toFixed(2)}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <div className="flex items-center border border-[#E8A09A]/30 rounded-lg bg-[#181212]">
                          <button
                            onClick={() => handleUpdateQty(product.id, quantity - 1)}
                            className="p-1 text-[#8A8A8A] hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 font-bold text-[#FDF8F7] text-[11px]">{quantity}</span>
                          <button
                            onClick={() => handleUpdateQty(product.id, quantity + 1)}
                            className="p-1 text-[#8A8A8A] hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => handleRemoveItem(product.id)}
                          className="p-1 text-rose-400 hover:text-rose-300"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2 border-t border-[#E8A09A]/20 pt-3">
              <label className="block text-[11px] text-[#8A8A8A] font-medium">Forma de Pagamento</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {(['PIX', 'Cartão de Crédito', 'Cartão de Débito', 'Dinheiro'] as PaymentMethod[]).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-semibold border transition-all text-center ${
                      paymentMethod === method
                        ? 'bg-rose-gold-gradient text-[#0D0D0D] border-transparent font-bold shadow-rose-gold-sm'
                        : 'bg-[#110D0D] border-[#E8A09A]/20 text-[#8A8A8A] hover:text-[#FDF8F7]'
                    }`}
                  >
                    {method === 'PIX' && '⚡ PIX'}
                    {method === 'Cartão de Crédito' && '💳 Crédito'}
                    {method === 'Cartão de Débito' && '💳 Débito'}
                    {method === 'Dinheiro' && '💵 Dinheiro'}
                  </button>
                ))}
              </div>
            </div>

            {/* Cash Given & Change if Cash Payment */}
            {paymentMethod === 'Dinheiro' && (
              <div className="grid grid-cols-2 gap-2 bg-[#181212] p-3 rounded-xl border border-amber-500/30">
                <div>
                  <label className="block text-[10px] text-[#8A8A8A] mb-1">Valor Recebido (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={cashGiven}
                    onChange={(e) => setCashGiven(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-[#110D0D] border border-amber-500/40 rounded-lg px-2.5 py-1 text-xs text-[#FDF8F7] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#8A8A8A] mb-1">Troco a Devolver</label>
                  <div className="text-sm font-bold text-amber-300 py-1">
                    R$ {changeDue.toFixed(2).replace('.', ',')}
                  </div>
                </div>
              </div>
            )}

            {/* Discount field */}
            <div className="flex items-center gap-2">
              <label className="text-[11px] text-[#8A8A8A] whitespace-nowrap">Desconto R$:</label>
              <input
                type="number"
                step="0.5"
                value={discountValue || ''}
                onChange={(e) => setDiscountValue(parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                className="w-24 bg-[#110D0D] border border-[#E8A09A]/30 rounded-lg px-2 py-1 text-xs text-[#FDF8F7] focus:outline-none"
              />
            </div>

            {/* Totals Breakdown */}
            <div className="border-t border-[#E8A09A]/20 pt-3 space-y-1 text-xs">
              <div className="flex justify-between text-[#8A8A8A]">
                <span>Subtotal:</span>
                <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
              </div>
              {discountValue > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Desconto:</span>
                  <span>- R$ {discountValue.toFixed(2).replace('.', ',')}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-[#FDF8F7] pt-1">
                <span>Total a Cobrar:</span>
                <span className="text-rose-gold-metallic text-lg">
                  R$ {total.toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>

            {/* Finalize Button */}
            <button
              onClick={handleFinalizeSale}
              disabled={isFinishing || posCart.length === 0}
              className={`w-full py-3.5 rounded-xl text-xs font-bold transition-all shadow-rose-gold flex items-center justify-center gap-2 ${
                posCart.length === 0
                  ? 'bg-[#181212] text-[#8A8A8A] cursor-not-allowed'
                  : 'bg-rose-gold-gradient text-[#0D0D0D] hover:brightness-110 cursor-pointer'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isFinishing ? 'Gravando Venda...' : 'Finalizar Venda & Baixar Estoque'}</span>
            </button>
          </div>

          {/* Last Sale Receipt Card */}
          {lastReceipt && (
            <div className="bg-[#110D0D] border border-emerald-500/40 rounded-2xl p-4 text-xs space-y-2 shadow-lg">
              <div className="flex items-center justify-between text-emerald-400 font-bold border-b border-emerald-500/20 pb-2">
                <span className="flex items-center gap-1.5">
                  <Receipt className="w-4 h-4" />
                  <span>Comprovante de Venda #{lastReceipt.orderNumber}</span>
                </span>
                <button
                  onClick={handlePrintReceipt}
                  className="p-1 rounded bg-emerald-950 hover:bg-emerald-900 text-emerald-300 text-[10px] flex items-center gap-1"
                >
                  <Printer className="w-3 h-3" /> Imprimir
                </button>
              </div>

              <div className="space-y-1 text-[#8A8A8A] text-[11px]">
                <p>Cliente: <strong className="text-[#FDF8F7]">{lastReceipt.customerName}</strong></p>
                <p>Pagamento: <strong className="text-[#FDF8F7]">{lastReceipt.paymentMethod}</strong></p>
                <p>Total Pago: <strong className="text-emerald-400">R$ {lastReceipt.total.toFixed(2)}</strong></p>
                {lastReceipt.paymentMethod === 'Dinheiro' && (
                  <p>Troco: R$ {lastReceipt.changeDue.toFixed(2)}</p>
                )}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
