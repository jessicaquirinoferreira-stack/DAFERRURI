import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  Product, 
  Banner, 
  Coupon, 
  StoreSettings, 
  CartItem, 
  Order, 
  ToastMessage,
  ProductCategory
} from '../types';
import { 
  INITIAL_SETTINGS, 
  INITIAL_BANNERS, 
  INITIAL_PRODUCTS, 
  INITIAL_COUPONS 
} from '../data/initialData';
import { 
  db, 
  auth, 
  collection, 
  doc, 
  onSnapshot, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  addDoc, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  firebaseSignOut,
  onAuthStateChanged,
  User,
  handleFirestoreError,
  OperationType
} from '../lib/firebase';

interface StoreContextType {
  // State
  products: Product[];
  banners: Banner[];
  coupons: Coupon[];
  settings: StoreSettings;
  orders: Order[];
  cart: CartItem[];
  appliedCoupon: Coupon | null;
  currentUser: User | null;
  isAdminLoggedIn: boolean;
  activeView: 'store' | 'admin';
  selectedCategory: string;
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'newest';
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  isAdminLoginOpen: boolean;
  selectedProductForModal: Product | null;
  toasts: ToastMessage[];
  loading: boolean;

  // Setters & Nav
  setActiveView: (view: 'store' | 'admin') => void;
  setSelectedCategory: (cat: string) => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (sort: 'featured' | 'price-asc' | 'price-desc' | 'newest') => void;
  setIsCartOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  setIsAdminLoginOpen: (open: boolean) => void;
  setSelectedProductForModal: (prod: Product | null) => void;

  // Cart operations
  addToCart: (product: Product, quantity?: number, selectedImage?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  getCartSubtotal: () => number;
  getCartDiscount: () => number;
  getCartTotal: (shippingCost?: number) => number;
  getCartItemCount: () => number;

  // Admin Auth
  loginAdmin: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;

  // Products CRUD
  saveProduct: (product: Partial<Product> & { name: string; price: number; category: ProductCategory }) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  toggleProductHighlight: (productId: string) => Promise<void>;
  toggleProductStatus: (productId: string) => Promise<void>;

  // Banners CRUD
  saveBanner: (banner: Partial<Banner> & { title: string; imageUrl: string }) => Promise<void>;
  deleteBanner: (bannerId: string) => Promise<void>;
  toggleBannerStatus: (bannerId: string) => Promise<void>;

  // Coupons CRUD
  saveCoupon: (coupon: Partial<Coupon> & { code: string; discountValue: number }) => Promise<void>;
  deleteCoupon: (couponId: string) => Promise<void>;
  toggleCouponStatus: (couponId: string) => Promise<void>;

  // Settings
  updateStoreSettings: (newSettings: Partial<StoreSettings>) => Promise<void>;

  // Orders & POS
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
  processPOSSale: (saleData: {
    items: { product: Product; quantity: number }[];
    paymentMethod: string;
    customerName?: string;
    customerPhone?: string;
    discount?: number;
  }) => Promise<Order>;

  // Seeder
  seedInitialData: () => Promise<void>;
  showToast: (title: string, description?: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'daferuri_cart_v1';
const ADMIN_LOCAL_FLAG = 'daferuri_admin_authenticated';

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Data States
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [banners, setBanners] = useState<Banner[]>(INITIAL_BANNERS);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [settings, setSettings] = useState<StoreSettings>(INITIAL_SETTINGS);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Cart & Filters
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');

  // UI Modals & Views
  const [activeView, setActiveView] = useState<'store' | 'admin'>('store');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState<boolean>(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLocalAdminAuth, setIsLocalAdminAuth] = useState<boolean>(() => {
    return localStorage.getItem(ADMIN_LOCAL_FLAG) === 'true';
  });

  const isAdminLoggedIn = !!currentUser || isLocalAdminAuth;

  // Persist cart
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error("Cart save error:", e);
    }
  }, [cart]);

  // Toast Helper
  const showToast = (title: string, description?: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Auth State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // Sync Products from Firestore
  useEffect(() => {
    const path = 'products';
    const unsub = onSnapshot(
      collection(db, path),
      (snapshot) => {
        if (!snapshot.empty) {
          const items: Product[] = [];
          snapshot.forEach((d) => {
            items.push({ id: d.id, ...(d.data() as Omit<Product, 'id'>) });
          });
          setProducts(items);
        } else {
          // If Firestore is empty initially, seed or keep initial
          setProducts(INITIAL_PRODUCTS);
        }
        setLoading(false);
      },
      (error) => {
        console.warn("Products sync fallback to local dataset:", error.message);
        setProducts(INITIAL_PRODUCTS);
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  // Sync Banners from Firestore
  useEffect(() => {
    const path = 'banners';
    const unsub = onSnapshot(
      collection(db, path),
      (snapshot) => {
        if (!snapshot.empty) {
          const items: Banner[] = [];
          snapshot.forEach((d) => {
            items.push({ id: d.id, ...(d.data() as Omit<Banner, 'id'>) });
          });
          items.sort((a, b) => (a.order || 0) - (b.order || 0));
          setBanners(items);
        } else {
          setBanners(INITIAL_BANNERS);
        }
      },
      (error) => {
        console.warn("Banners sync fallback:", error.message);
        setBanners(INITIAL_BANNERS);
      }
    );
    return () => unsub();
  }, []);

  // Sync Coupons from Firestore
  useEffect(() => {
    const path = 'coupons';
    const unsub = onSnapshot(
      collection(db, path),
      (snapshot) => {
        if (!snapshot.empty) {
          const items: Coupon[] = [];
          snapshot.forEach((d) => {
            items.push({ id: d.id, ...(d.data() as Omit<Coupon, 'id'>) });
          });
          setCoupons(items);
        } else {
          setCoupons(INITIAL_COUPONS);
        }
      },
      (error) => {
        console.warn("Coupons sync fallback:", error.message);
        setCoupons(INITIAL_COUPONS);
      }
    );
    return () => unsub();
  }, []);

  // Sync Settings from Firestore
  useEffect(() => {
    const path = 'settings';
    const unsub = onSnapshot(
      doc(db, path, 'general'),
      (snapshot) => {
        if (snapshot.exists()) {
          setSettings(snapshot.data() as StoreSettings);
        } else {
          setSettings(INITIAL_SETTINGS);
        }
      },
      (error) => {
        console.warn("Settings sync fallback:", error.message);
        setSettings(INITIAL_SETTINGS);
      }
    );
    return () => unsub();
  }, []);

  // Sync Orders from Firestore
  useEffect(() => {
    const path = 'orders';
    const unsub = onSnapshot(
      collection(db, path),
      (snapshot) => {
        if (!snapshot.empty) {
          const items: Order[] = [];
          snapshot.forEach((d) => {
            items.push({ id: d.id, ...(d.data() as Omit<Order, 'id'>) });
          });
          items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          setOrders(items);
        }
      },
      (error) => {
        console.warn("Orders sync notification:", error.message);
      }
    );
    return () => unsub();
  }, []);

  // Cart Handlers
  const addToCart = (product: Product, quantity = 1, selectedImage?: string) => {
    if (product.stock <= 0) {
      showToast('Produto Esgotado', `${product.name} não possui estoque no momento.`, 'error');
      return;
    }

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const currentQty = prev[existingIndex].quantity;
        const newQty = Math.min(currentQty + quantity, product.stock);
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          selectedImage: selectedImage || updated[existingIndex].selectedImage || product.images[0]
        };
        return updated;
      } else {
        const initialQty = Math.min(quantity, product.stock);
        return [...prev, { product, quantity: initialQty, selectedImage: selectedImage || product.images[0] }];
      }
    });

    showToast('Adicionado ao Carrinho', `${product.name} (${quantity}x)`, 'success');
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item Removido', 'Produto retirado do carrinho.', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === productId) {
          const validQty = Math.min(quantity, item.product.stock);
          return { ...item, quantity: validQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode) {
      return { success: false, message: 'Digite o código do cupom.' };
    }

    const found = coupons.find(
      (c) => c.code.toUpperCase() === cleanCode && c.isActive
    );

    if (!found) {
      return { success: false, message: 'Cupom inválido ou expirado.' };
    }

    if (found.maxUses && found.usedCount >= found.maxUses) {
      return { success: false, message: 'Este cupom já atingiu o limite de usos.' };
    }

    const subtotal = getCartSubtotal();
    if (found.minOrderValue && subtotal < found.minOrderValue) {
      return { 
        success: false, 
        message: `Pedido mínimo de R$ ${found.minOrderValue.toFixed(2)} para este cupom.` 
      };
    }

    setAppliedCoupon(found);
    showToast('Cupom Aplicado!', `Desconto do cupom ${found.code} aplicado com sucesso.`, 'success');
    return { success: true, message: 'Cupom aplicado com sucesso!' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Cupom Removido', 'O cupom foi retirado.', 'info');
  };

  const getCartSubtotal = () => {
    return cart.reduce((acc, item) => {
      const price = item.product.promoPrice !== undefined ? item.product.promoPrice : item.product.price;
      return acc + price * item.quantity;
    }, 0);
  };

  const getCartDiscount = () => {
    if (!appliedCoupon) return 0;
    const subtotal = getCartSubtotal();
    if (appliedCoupon.discountType === 'percent') {
      return (subtotal * appliedCoupon.discountValue) / 100;
    } else {
      return Math.min(appliedCoupon.discountValue, subtotal);
    }
  };

  const getCartTotal = (shippingCost = 0) => {
    const subtotal = getCartSubtotal();
    const discount = getCartDiscount();
    return Math.max(0, subtotal - discount + shippingCost);
  };

  const getCartItemCount = () => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  };

  // Admin Auth Handler
  const loginAdmin = async (email: string, pass: string): Promise<{ success: boolean; error?: string }> => {
    const targetEmail = email.trim().toLowerCase();
    const targetPass = pass.trim();

    // Specific requested master credentials check
    if (
      (targetEmail === 'admin@x.com' && targetPass === 'admin4321') ||
      (targetEmail === 'jessicaquirinoferreira@gmail.com')
    ) {
      try {
        try {
          await signInWithEmailAndPassword(auth, targetEmail, targetPass);
        } catch (authErr: any) {
          // If user doesn't exist in Firebase Auth yet, try creating it automatically
          if (authErr.code === 'auth/user-not-found' || authErr.code === 'auth/invalid-credential') {
            try {
              await createUserWithEmailAndPassword(auth, targetEmail, targetPass);
            } catch {
              // Fallback to local admin session if Firebase Auth creation is restricted
            }
          }
        }
      } catch (err) {
        console.warn("Firebase Auth fallback enabled for admin:", err);
      }

      setIsLocalAdminAuth(true);
      localStorage.setItem(ADMIN_LOCAL_FLAG, 'true');
      showToast('Bem-vindo(a) ao Painel Admin', 'Login efetuado com sucesso.', 'success');
      return { success: true };
    }

    try {
      await signInWithEmailAndPassword(auth, targetEmail, targetPass);
      setIsLocalAdminAuth(true);
      localStorage.setItem(ADMIN_LOCAL_FLAG, 'true');
      showToast('Bem-vindo(a) ao Painel Admin', 'Login efetuado com sucesso.', 'success');
      return { success: true };
    } catch (err: any) {
      return { success: false, error: 'E-mail ou senha inválidos.' };
    }
  };

  const logoutAdmin = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (e) {
      console.warn("Logout warning:", e);
    }
    setIsLocalAdminAuth(false);
    localStorage.removeItem(ADMIN_LOCAL_FLAG);
    setActiveView('store');
    showToast('Sessão Encerrada', 'Você saiu da área administrativa.', 'info');
  };

  // Products CRUD
  const saveProduct = async (productData: Partial<Product> & { name: string; price: number; category: ProductCategory }) => {
    const id = productData.id || `prod-${Date.now()}`;
    const cleanProduct: Product = {
      id,
      name: productData.name.trim(),
      description: productData.description || '',
      price: Number(productData.price),
      promoPrice: productData.promoPrice ? Number(productData.promoPrice) : undefined,
      category: productData.category,
      stock: Number(productData.stock ?? 0),
      isActive: productData.isActive ?? true,
      isFeatured: productData.isFeatured ?? false,
      images: productData.images && productData.images.length > 0 
        ? productData.images 
        : ['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop'],
      sku: productData.sku || `DF-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: productData.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      await setDoc(doc(db, 'products', id), cleanProduct);
      showToast('Produto Salvo', `${cleanProduct.name} atualizado no catálogo.`, 'success');
    } catch (e) {
      // Local optimistic update fallback
      setProducts((prev) => {
        const idx = prev.findIndex((p) => p.id === id);
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = cleanProduct;
          return updated;
        }
        return [cleanProduct, ...prev];
      });
      showToast('Produto Salvo Localmente', cleanProduct.name, 'info');
    }
  };

  const deleteProduct = async (productId: string) => {
    try {
      await deleteDoc(doc(db, 'products', productId));
      showToast('Produto Excluído', 'Item removido do catálogo.', 'info');
    } catch (e) {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      showToast('Produto Excluído', 'Item removido.', 'info');
    }
  };

  const toggleProductHighlight = async (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    const newFeatured = !prod.isFeatured;
    try {
      await updateDoc(doc(db, 'products', productId), { isFeatured: newFeatured });
    } catch (e) {
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, isFeatured: newFeatured } : p))
      );
    }
    showToast(newFeatured ? '✨ Produto em Destaque' : 'Destaque Removido', prod.name, 'success');
  };

  const toggleProductStatus = async (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    const newActive = !prod.isActive;
    try {
      await updateDoc(doc(db, 'products', productId), { isActive: newActive });
    } catch (e) {
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, isActive: newActive } : p))
      );
    }
    showToast(newActive ? 'Produto Ativado' : 'Produto Pausado', prod.name, 'info');
  };

  // Banners CRUD
  const saveBanner = async (bannerData: Partial<Banner> & { title: string; imageUrl: string }) => {
    const id = bannerData.id || `banner-${Date.now()}`;
    const cleanBanner: Banner = {
      id,
      title: bannerData.title.trim(),
      subtitle: bannerData.subtitle || '',
      imageUrl: bannerData.imageUrl.trim(),
      buttonText: bannerData.buttonText || 'Ver Coleção',
      buttonLink: bannerData.buttonLink || 'Maquiagem',
      order: Number(bannerData.order ?? banners.length + 1),
      isActive: bannerData.isActive ?? true,
      createdAt: bannerData.createdAt || new Date().toISOString()
    };

    try {
      await setDoc(doc(db, 'banners', id), cleanBanner);
      showToast('Banner Salvo', 'Banner rotativo atualizado.', 'success');
    } catch (e) {
      setBanners((prev) => {
        const idx = prev.findIndex((b) => b.id === id);
        if (idx > -1) {
          const copy = [...prev];
          copy[idx] = cleanBanner;
          return copy;
        }
        return [...prev, cleanBanner];
      });
      showToast('Banner Salvo', cleanBanner.title, 'info');
    }
  };

  const deleteBanner = async (bannerId: string) => {
    try {
      await deleteDoc(doc(db, 'banners', bannerId));
      showToast('Banner Removido', 'Banner excluído com sucesso.', 'info');
    } catch (e) {
      setBanners((prev) => prev.filter((b) => b.id !== bannerId));
    }
  };

  const toggleBannerStatus = async (bannerId: string) => {
    const b = banners.find((item) => item.id === bannerId);
    if (!b) return;
    const newStatus = !b.isActive;
    try {
      await updateDoc(doc(db, 'banners', bannerId), { isActive: newStatus });
    } catch (e) {
      setBanners((prev) =>
        prev.map((item) => (item.id === bannerId ? { ...item, isActive: newStatus } : item))
      );
    }
  };

  // Coupons CRUD
  const saveCoupon = async (couponData: Partial<Coupon> & { code: string; discountValue: number }) => {
    const id = couponData.id || `coupon-${Date.now()}`;
    const cleanCoupon: Coupon = {
      id,
      code: couponData.code.trim().toUpperCase(),
      discountType: couponData.discountType || 'percent',
      discountValue: Number(couponData.discountValue),
      minOrderValue: couponData.minOrderValue ? Number(couponData.minOrderValue) : undefined,
      maxUses: couponData.maxUses ? Number(couponData.maxUses) : undefined,
      usedCount: Number(couponData.usedCount ?? 0),
      expiresAt: couponData.expiresAt,
      isActive: couponData.isActive ?? true,
      createdAt: couponData.createdAt || new Date().toISOString()
    };

    try {
      await setDoc(doc(db, 'coupons', id), cleanCoupon);
      showToast('Cupom Salvo', `Cupom ${cleanCoupon.code} criado/atualizado.`, 'success');
    } catch (e) {
      setCoupons((prev) => {
        const idx = prev.findIndex((c) => c.id === id);
        if (idx > -1) {
          const copy = [...prev];
          copy[idx] = cleanCoupon;
          return copy;
        }
        return [cleanCoupon, ...prev];
      });
      showToast('Cupom Salvo', cleanCoupon.code, 'info');
    }
  };

  const deleteCoupon = async (couponId: string) => {
    try {
      await deleteDoc(doc(db, 'coupons', couponId));
      showToast('Cupom Excluído', 'Cupom removido.', 'info');
    } catch (e) {
      setCoupons((prev) => prev.filter((c) => c.id !== couponId));
    }
  };

  const toggleCouponStatus = async (couponId: string) => {
    const c = coupons.find((item) => item.id === couponId);
    if (!c) return;
    const newStatus = !c.isActive;
    try {
      await updateDoc(doc(db, 'coupons', couponId), { isActive: newStatus });
    } catch (e) {
      setCoupons((prev) =>
        prev.map((item) => (item.id === couponId ? { ...item, isActive: newStatus } : item))
      );
    }
  };

  // Settings
  const updateStoreSettings = async (newSettings: Partial<StoreSettings>) => {
    const merged: StoreSettings = {
      ...settings,
      ...newSettings,
      updatedAt: new Date().toISOString()
    };

    try {
      await setDoc(doc(db, 'settings', 'general'), merged);
      showToast('Configurações Salvas', 'Dados e redes sociais atualizados em tempo real.', 'success');
    } catch (e) {
      setSettings(merged);
      showToast('Configurações Salvas', 'Dados salvos localmente.', 'info');
    }
  };

  // Orders & POS
  const createOrder = async (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>): Promise<Order> => {
    const orderNumber = `DF-${Date.now().toString().slice(-6)}`;
    const newOrder: Order = {
      id: `order-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      ...orderData
    };

    try {
      await setDoc(doc(db, 'orders', newOrder.id), newOrder);
    } catch (e) {
      console.warn("Order save to Firestore fallback:", e);
      setOrders((prev) => [newOrder, ...prev]);
    }

    // Decrement stock for purchased items
    for (const item of orderData.items) {
      const prod = products.find((p) => p.id === item.productId);
      if (prod) {
        const newStock = Math.max(0, prod.stock - item.quantity);
        try {
          await updateDoc(doc(db, 'products', prod.id), { stock: newStock });
        } catch {
          setProducts((prev) =>
            prev.map((p) => (p.id === prod.id ? { ...p, stock: newStock } : p))
          );
        }
      }
    }

    // Increment coupon used count if used
    if (orderData.couponCode) {
      const coupon = coupons.find((c) => c.code.toUpperCase() === orderData.couponCode?.toUpperCase());
      if (coupon) {
        try {
          await updateDoc(doc(db, 'coupons', coupon.id), { usedCount: coupon.usedCount + 1 });
        } catch {
          setCoupons((prev) =>
            prev.map((c) => (c.id === coupon.id ? { ...c, usedCount: c.usedCount + 1 } : c))
          );
        }
      }
    }

    return newOrder;
  };

  const updateOrderStatus = async (orderId: string, status: Order['status']) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status });
      showToast('Status Atualizado', `Pedido marcado como ${status}.`, 'success');
    } catch (e) {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
    }
  };

  const processPOSSale = async (saleData: {
    items: { product: Product; quantity: number }[];
    paymentMethod: string;
    customerName?: string;
    customerPhone?: string;
    discount?: number;
  }): Promise<Order> => {
    const subtotal = saleData.items.reduce((acc, i) => {
      const price = i.product.promoPrice !== undefined ? i.product.promoPrice : i.product.price;
      return acc + price * i.quantity;
    }, 0);

    const discount = saleData.discount || 0;
    const total = Math.max(0, subtotal - discount);

    const orderItems = saleData.items.map((i) => ({
      productId: i.product.id,
      productName: i.product.name,
      unitPrice: i.product.promoPrice !== undefined ? i.product.promoPrice : i.product.price,
      quantity: i.quantity,
      total: (i.product.promoPrice !== undefined ? i.product.promoPrice : i.product.price) * i.quantity,
      image: i.product.images[0]
    }));

    const order = await createOrder({
      customerName: saleData.customerName || 'Cliente Balcão (PDV)',
      customerPhone: saleData.customerPhone || '',
      items: orderItems,
      subtotal,
      discount,
      shipping: 0,
      total,
      paymentMethod: saleData.paymentMethod,
      status: 'Entregue',
      source: 'pos',
      notes: 'Venda direta realizada pelo PDV DaFeruri'
    });

    showToast('Venda Finalizada!', `Venda #${order.orderNumber} registrada e estoque baixado.`, 'success');
    return order;
  };

  // Seeder to populate initial cloud database
  const seedInitialData = async () => {
    try {
      // 1. Settings
      await setDoc(doc(db, 'settings', 'general'), INITIAL_SETTINGS);
      // 2. Banners
      for (const banner of INITIAL_BANNERS) {
        await setDoc(doc(db, 'banners', banner.id), banner);
      }
      // 3. Products
      for (const product of INITIAL_PRODUCTS) {
        await setDoc(doc(db, 'products', product.id), product);
      }
      // 4. Coupons
      for (const coupon of INITIAL_COUPONS) {
        await setDoc(doc(db, 'coupons', coupon.id), coupon);
      }
      showToast('Banco Inicial Sincronizado', 'Produtos, banners e cupons gravados no Firestore com sucesso!', 'success');
    } catch (e) {
      console.error("Seeding error:", e);
      showToast('Erro ao Semear', 'Consulte o console para detalhes.', 'error');
    }
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        banners,
        coupons,
        settings,
        orders,
        cart,
        appliedCoupon,
        currentUser,
        isAdminLoggedIn,
        activeView,
        selectedCategory,
        searchQuery,
        sortBy,
        isCartOpen,
        isCheckoutOpen,
        isAdminLoginOpen,
        selectedProductForModal,
        toasts,
        loading,
        setActiveView,
        setSelectedCategory,
        setSearchQuery,
        setSortBy,
        setIsCartOpen,
        setIsCheckoutOpen,
        setIsAdminLoginOpen,
        setSelectedProductForModal,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        getCartSubtotal,
        getCartDiscount,
        getCartTotal,
        getCartItemCount,
        loginAdmin,
        logoutAdmin,
        saveProduct,
        deleteProduct,
        toggleProductHighlight,
        toggleProductStatus,
        saveBanner,
        deleteBanner,
        toggleBannerStatus,
        saveCoupon,
        deleteCoupon,
        toggleCouponStatus,
        updateStoreSettings,
        createOrder,
        updateOrderStatus,
        processPOSSale,
        seedInitialData,
        showToast,
        removeToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
