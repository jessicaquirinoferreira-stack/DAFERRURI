import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useStore();

  return (
    <div id="toast-notifications-container" className="fixed bottom-5 left-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto bg-[#141414] border border-[#E8A09A]/40 rounded-xl p-3.5 shadow-2xl backdrop-blur-md flex items-start gap-3 relative overflow-hidden"
          >
            {/* Top metallic bar */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-rose-gold-gradient" />

            {/* Icon */}
            <div className="mt-0.5 flex-shrink-0">
              {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#E8A09A]" />}
              {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400" />}
              {toast.type === 'info' && <Info className="w-5 h-5 text-[#F5C4BC]" />}
            </div>

            {/* Content */}
            <div className="flex-1 pr-4">
              <h4 className="text-sm font-semibold text-[#FDF8F7] leading-tight">{toast.title}</h4>
              {toast.description && (
                <p className="text-xs text-[#8A8A8A] mt-1 leading-relaxed">{toast.description}</p>
              )}
            </div>

            {/* Close */}
            <button
              onClick={() => removeToast(toast.id)}
              className="text-[#8A8A8A] hover:text-[#FDF8F7] transition-colors p-1"
              aria-label="Fechar notificação"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
