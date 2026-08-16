import { Product, Banner, Coupon, StoreSettings } from '../types';

export const INITIAL_SETTINGS: StoreSettings = {
  storeName: "DaFeruri",
  tagline: "Beleza • Confiança • Realce",
  whatsappNumber: "5511999998888", // Default WhatsApp configured (editable in admin)
  instagramUrl: "https://instagram.com/daferuri.oficial",
  facebookUrl: "https://facebook.com/daferuri.oficial",
  tiktokUrl: "https://tiktok.com/@daferuri",
  youtubeUrl: "https://youtube.com/@daferuri",
  address: "Av. Paulista, 1500 - Jardins, São Paulo - SP",
  email: "contato@daferuri.com.br",
  freeShippingThreshold: 199.00,
  whatsappOrderTemplate: "Olá DaFeruri! Gostaria de confirmar meu pedido feito pelo site:",
  updatedAt: new Date().toISOString()
};

export const INITIAL_BANNERS: Banner[] = [
  {
    id: "banner-1",
    title: "Coleção Sublime Rose Gold",
    subtitle: "Realce sua beleza autêntica com maquiagens de alta fixação e brilho sofisticado.",
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1600&auto=format&fit=crop",
    buttonText: "Explorar Maquiagem",
    buttonLink: "Maquiagem",
    order: 1,
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "banner-2",
    title: "Perfumes Exclusivos & Marcantes",
    subtitle: "Fragrâncias envolventes com notas florais nobres e essências importadas.",
    imageUrl: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1600&auto=format&fit=crop",
    buttonText: "Ver Perfumaria",
    buttonLink: "Perfumes",
    order: 2,
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "banner-3",
    title: "Cosméticos & Skincare Radiante",
    subtitle: "Tratamento facial intensivo com ácido hialurônico e hidratação profunda.",
    imageUrl: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1600&auto=format&fit=crop",
    buttonText: "Cuidar da Pele",
    buttonLink: "Cosméticos",
    order: 3,
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "banner-4",
    title: "Acessórios & Pincéis de Luxo",
    subtitle: "Kits de pincéis aveludados e semijoias banhadas para coroar seu visual.",
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1600&auto=format&fit=crop",
    buttonText: "Conhecer Acessórios",
    buttonLink: "Acessórios",
    order: 4,
    isActive: true,
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Batom Líquido Matte Velvet Rose",
    description: "Fórmula de longa duração com acabamento aveludado e enriquecido com manteiga de karité e vitamina E. Não resseca os lábios e entrega uma pigmentação intensa logo na primeira passada.",
    price: 69.90,
    promoPrice: 49.90,
    category: "Maquiagem",
    stock: 24,
    isActive: true,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591360236480-4ed861025fa1?q=80&w=800&auto=format&fit=crop"
    ],
    sku: "DF-BAT-001",
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-2",
    name: "Paleta de Sombras Golden Glow 18 Cores",
    description: "Uma sinfonia de tons quentes, terrosos e metalizados rose gold de alta fixação. Textura ultrafina que esfuma como um sonho e partículas de pérolas reflexivas.",
    price: 149.90,
    promoPrice: 119.90,
    category: "Maquiagem",
    stock: 12,
    isActive: true,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?q=80&w=800&auto=format&fit=crop"
    ],
    sku: "DF-PAL-002",
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-3",
    name: "Sérum Facial Iluminador Vitamina C & Ácido Hialurônico",
    description: "Tratamento facial potente que uniformiza o tom da pele, reduz linhas finas e devolve o viço natural. Absorção instantânea sem deixar a pele oleosa.",
    price: 119.00,
    promoPrice: 89.90,
    category: "Cosméticos",
    stock: 35,
    isActive: true,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608248597359-597405eb7ce9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop"
    ],
    sku: "DF-SER-003",
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-4",
    name: "Eau de Parfum D'afer Royale 100ml",
    description: "Fragrância marcante e inebriante. Notas de topo de bergamota e framboesa, coração floral de jasmim nobre e flor de laranjeira, finalizado com âmbar e baunilha de Madagascar.",
    price: 249.90,
    promoPrice: 199.90,
    category: "Perfumes",
    stock: 8,
    isActive: true,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800&auto=format&fit=crop"
    ],
    sku: "DF-PERF-004",
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-5",
    name: "Kit Pincéis Profissionais Imperial Rose 12 Peças",
    description: "Cerdas veganas ultrafinas e macias com cabo ergonômico metálico rose gold. Acompanha estojo de couro ecológico premium para transporte seguro.",
    price: 139.90,
    promoPrice: 109.90,
    category: "Acessórios",
    stock: 18,
    isActive: true,
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop"
    ],
    sku: "DF-PIN-005",
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-6",
    name: "Creme Hidratante Corporal Glow Nectar 250ml",
    description: "Manteiga de cacau, óleo de amêndoas e partículas de mica dourada que deixam a pele aveludada com um brilho solar sutil e perfume duradouro.",
    price: 79.90,
    category: "Cosméticos",
    stock: 40,
    isActive: true,
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1608248597359-597405eb7ce9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop"
    ],
    sku: "DF-CORP-006",
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-7",
    name: "Máscara de Cílios Volume & Curvatura Extrema",
    description: "Pincel anatômico em formato de ampulheta que alcança até os menores fios. Fórmula à prova d'água com cera de abelha sintética e pantenol.",
    price: 59.90,
    promoPrice: 44.90,
    category: "Maquiagem",
    stock: 50,
    isActive: true,
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1631214500115-598fc2cb8d2d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop"
    ],
    sku: "DF-RIM-007",
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-8",
    name: "Eau de Parfum Flora Sublime 50ml",
    description: "Um buquê floral cintilante de rosas damascenas, peônias e almíscar branco. Leveza e requinte para mulheres modernas que exalam elegância.",
    price: 189.90,
    promoPrice: 159.90,
    category: "Perfumes",
    stock: 15,
    isActive: true,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop"
    ],
    sku: "DF-PERF-008",
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-9",
    name: "Organizador Giratório Acrílico Diamond para Cosméticos",
    description: "Organizador 360 graus com divisórias ajustáveis e acabamento lapidado estilo diamante. Perfeito para manter sua penteadeira elegante e prática.",
    price: 119.00,
    promoPrice: 94.90,
    category: "Acessórios",
    stock: 9,
    isActive: true,
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop"
    ],
    sku: "DF-ORG-009",
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: "coupon-1",
    code: "BEMVINDA10",
    discountType: "percent",
    discountValue: 10,
    minOrderValue: 50,
    maxUses: 500,
    usedCount: 14,
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "coupon-2",
    code: "ROSEGOLD20",
    discountType: "percent",
    discountValue: 20,
    minOrderValue: 150,
    maxUses: 200,
    usedCount: 28,
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "coupon-3",
    code: "BELEZA30",
    discountType: "fixed",
    discountValue: 30,
    minOrderValue: 200,
    maxUses: 100,
    usedCount: 8,
    isActive: true,
    createdAt: new Date().toISOString()
  }
];
