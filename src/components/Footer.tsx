import React from 'react';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';
import { 
  Instagram, 
  Facebook, 
  Youtube, 
  MessageCircle, 
  MapPin, 
  Mail, 
  Phone, 
  ShieldCheck, 
  CreditCard, 
  Lock, 
  Sparkles, 
  KeyRound
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { 
    settings, 
    setSelectedCategory, 
    setActiveView, 
    isAdminLoggedIn, 
    setIsAdminLoginOpen 
  } = useStore();

  const handleCategoryClick = (cat: string) => {
    setActiveView('store');
    setSelectedCategory(cat);
    const vitrine = document.getElementById('vitrine-section');
    if (vitrine) {
      vitrine.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="main-store-footer" className="bg-[#090707] text-[#FDF8F7] border-t border-[#E8A09A]/20 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-[#E8A09A]/15">
          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#110D0D] border border-[#E8A09A]/15">
            <div className="w-10 h-10 rounded-full bg-[#181212] border border-[#E8A09A]/30 flex items-center justify-center text-[#E8A09A]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#F5C4BC]">Produtos 100% Originais</h4>
              <p className="text-[11px] text-[#8A8A8A]">Garantia e procedência comprovada</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#110D0D] border border-[#E8A09A]/15">
            <div className="w-10 h-10 rounded-full bg-[#181212] border border-[#E8A09A]/30 flex items-center justify-center text-[#E8A09A]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#F5C4BC]">Frete Grátis Especial</h4>
              <p className="text-[11px] text-[#8A8A8A]">Acima de R$ {settings.freeShippingThreshold.toFixed(2)}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#110D0D] border border-[#E8A09A]/15">
            <div className="w-10 h-10 rounded-full bg-[#181212] border border-[#E8A09A]/30 flex items-center justify-center text-[#E8A09A]">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#F5C4BC]">Pagamento Flexível</h4>
              <p className="text-[11px] text-[#8A8A8A]">PIX com desconto ou Cartão</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#110D0D] border border-[#E8A09A]/15">
            <div className="w-10 h-10 rounded-full bg-[#181212] border border-[#E8A09A]/30 flex items-center justify-center text-[#E8A09A]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#F5C4BC]">Compra 100% Segura</h4>
              <p className="text-[11px] text-[#8A8A8A]">Ambiente criptografado SSL</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-12">
          
          {/* Brand & About */}
          <div className="space-y-4 md:col-span-1">
            <Logo size="md" />
            <p className="text-xs text-[#8A8A8A] leading-relaxed pt-2">
              A DaFeruri é dedicada a elevar sua autoestima com o que há de mais refinado no universo da beleza, cosméticos, acessórios e alta perfumaria.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#161111] border border-[#E8A09A]/30 flex items-center justify-center text-[#8A8A8A] hover:text-[#E8A09A] hover:border-[#E8A09A] transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#161111] border border-[#E8A09A]/30 flex items-center justify-center text-[#8A8A8A] hover:text-[#E8A09A] hover:border-[#E8A09A] transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#161111] border border-[#E8A09A]/30 flex items-center justify-center text-[#8A8A8A] hover:text-[#E8A09A] hover:border-[#E8A09A] transition-all"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Categories */}
          <div className="space-y-3">
            <h3 className="font-serif-luxury text-sm font-bold text-[#F5C4BC] uppercase tracking-wider">
              Categorias
            </h3>
            <ul className="space-y-2 text-xs text-[#8A8A8A]">
              <li>
                <button onClick={() => handleCategoryClick('Maquiagem')} className="hover:text-[#E8A09A] transition-colors">
                  Maquiagens & Batons
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('Cosméticos')} className="hover:text-[#E8A09A] transition-colors">
                  Cosméticos & Tratamento Facial
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('Acessórios')} className="hover:text-[#E8A09A] transition-colors">
                  Pincéis & Acessórios de Luxo
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('Perfumes')} className="hover:text-[#E8A09A] transition-colors">
                  Perfumes & Fragrâncias Importadas
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('Todos')} className="hover:text-[#E8A09A] transition-colors">
                  Ver Todos os Produtos
                </button>
              </li>
            </ul>
          </div>

          {/* Institutional / Info */}
          <div className="space-y-3" id="sobre-section">
            <h3 className="font-serif-luxury text-sm font-bold text-[#F5C4BC] uppercase tracking-wider">
              Atendimento & Suporte
            </h3>
            <ul className="space-y-2.5 text-xs text-[#8A8A8A]">
              <li className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-[#E8A09A] flex-shrink-0" />
                <span>WhatsApp: {settings.whatsappNumber}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#E8A09A] flex-shrink-0" />
                <span>{settings.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E8A09A] flex-shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
            </ul>
          </div>

          {/* Horários & Segurança */}
          <div className="space-y-3" id="contato-section">
            <h3 className="font-serif-luxury text-sm font-bold text-[#F5C4BC] uppercase tracking-wider">
              Horário de Atendimento
            </h3>
            <p className="text-xs text-[#8A8A8A] leading-relaxed">
              Segunda a Sexta: 09h às 19h<br />
              Sábado: 09h às 14h<br />
              Domingos e Feriados: Atendimento automatizado via WhatsApp.
            </p>
            <div className="pt-2">
              <span className="text-[10px] text-[#8A8A8A] block mb-1.5 font-medium">Formas de Pagamento:</span>
              <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#E8A09A]">
                <span className="px-2.5 py-1 rounded-lg bg-[#161111] border border-[#E8A09A]/20">PIX Instantâneo</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#161111] border border-[#E8A09A]/20">Cartão de Crédito</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#161111] border border-[#E8A09A]/20">Boleto</span>
              </div>
            </div>

            {/* Acesso Área Administrativa (Lojista) posicionado diretamente abaixo de Formas de Pagamento */}
            <div className="pt-4 border-t border-[#E8A09A]/15 mt-3">
              <span className="text-[10px] text-[#8A8A8A] block mb-1.5 font-medium">Gestão da Loja:</span>
              <button
                id="footer-admin-link"
                type="button"
                onClick={() => {
                  if (isAdminLoggedIn) {
                    setActiveView('admin');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    setIsAdminLoginOpen(true);
                  }
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs font-medium text-[#F5C4BC] bg-[#1A1313] hover:bg-[#E8A09A] hover:text-[#0D0D0D] border border-[#E8A09A]/30 hover:border-[#E8A09A] transition-all py-2 px-3.5 rounded-xl shadow-sm cursor-pointer active:scale-95 group relative z-10"
              >
                <KeyRound className="w-3.5 h-3.5 text-[#E8A09A] group-hover:text-[#0D0D0D] transition-colors flex-shrink-0" />
                <span>{isAdminLoggedIn ? 'Acessar Painel Administrativo' : 'Acessar Área Administrativa'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-6 border-t border-[#E8A09A]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A8A8A]">
          <p>© {new Date().getFullYear()} DaFeruri Comércio de Cosméticos. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4 text-[11px] text-[#8A8A8A]/70">
            <span>Ambiente Seguro • SSL 256-bit</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
