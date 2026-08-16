import React from 'react';
import { useStore } from '../context/StoreContext';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const { settings } = useStore();

  const handleOpenWhatsApp = () => {
    const cleanPhone = settings.whatsappNumber.replace(/\D/g, '');
    const welcomeMsg = encodeURIComponent(
      settings.whatsappOrderTemplate || 
      'Olá DaFeruri! ✨ Gostaria de tirar dúvidas sobre os produtos e promoções.'
    );
    window.open(`https://wa.me/${cleanPhone}?text=${welcomeMsg}`, '_blank');
  };

  return (
    <div id="floating-whatsapp-container" className="fixed bottom-6 right-6 z-40">
      <button
        id="btn-floating-whatsapp"
        onClick={handleOpenWhatsApp}
        className="group relative flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-[#0D0D0D] font-bold rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        aria-label="Fale conosco no WhatsApp"
      >
        {/* Pulse effect */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none" />

        <MessageCircle className="w-6 h-6 fill-black text-[#25D366] flex-shrink-0" />
        <span className="hidden sm:inline text-xs font-bold tracking-wide uppercase">
          Atendimento WhatsApp
        </span>
      </button>
    </div>
  );
};
