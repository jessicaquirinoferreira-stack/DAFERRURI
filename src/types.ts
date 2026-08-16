export type ProductCategory = 'Maquiagem' | 'Cosméticos' | 'Acessórios' | 'Perfumes';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  promoPrice?: number;
  category: ProductCategory;
  stock: number;
  isActive: boolean;
  isFeatured: boolean;
  images: string[];
  createdAt: string;
  updatedAt?: string;
  sku?: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  buttonText: string;
  buttonLink: string;
  order: number;
  isActive: boolean;
  createdAt: string;
}

export type CouponType = 'percent' | 'fixed';

export interface Coupon {
  id: string;
  code: string;
  discountType: CouponType;
  discountValue: number;
  minOrderValue?: number;
  maxUses?: number;
  usageLimit?: number;
  usedCount: number;
  expiresAt?: string;
  isActive: boolean;
  createdAt: string;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  whatsappNumber: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  youtubeUrl: string;
  address: string;
  email: string;
  freeShippingThreshold: number;
  whatsappOrderTemplate?: string;
  updatedAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedImage?: string;
}

export interface ShippingInfo {
  cep: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  recipientName: string;
  recipientPhone: string;
  shippingOption: 'sedex' | 'pac' | 'gratis' | 'retirada';
  shippingCost: number;
}

export type OrderStatus = 'Pendente' | 'Confirmado' | 'Em Preparo' | 'Enviado' | 'Entregue' | 'Cancelado';
export type OrderSource = 'whatsapp' | 'pos';
export type PaymentMethod = 'PIX' | 'Cartão de Crédito' | 'Cartão de Débito' | 'Dinheiro' | 'WhatsApp / Link' | string;

export interface OrderItem {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  total: number;
  image?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerAddress?: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shipping: number;
  shippingMethod?: string;
  total: number;
  paymentMethod: string;
  status: OrderStatus;
  source: OrderSource;
  notes?: string;
  createdAt: string;
}

export interface ViaCepResponse {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ibge?: string;
  gia?: string;
  ddd?: string;
  siafi?: string;
  erro?: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'error' | 'info';
}
