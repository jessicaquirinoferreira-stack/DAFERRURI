import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';
import { X, Lock, Mail, KeyRound, Loader2, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AdminLoginModal: React.FC = () => {
  const { isAdminLoginOpen, setIsAdminLoginOpen, loginAdmin, setActiveView } = useStore();

  const [email, setEmail] = useState('admin@x.com');
  const [password, setPassword] = useState('admin4321');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isAdminLoginOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    const res = await loginAdmin(email, password);
    setLoading(false);

    if (res.success) {
      setIsAdminLoginOpen(false);
      setActiveView('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setErrorMessage(res.error || 'Credenciais inválidas.');
    }
  };

  const handleQuickFill = () => {
    setEmail('admin@x.com');
    setPassword('admin4321');
  };

  return (
    <AnimatePresence>
      <div
        id="admin-login-backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        onClick={() => setIsAdminLoginOpen(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-[#110D0D] border border-[#E8A09A]/40 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl overflow-hidden"
        >
          {/* Top Bar Accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-rose-gold-gradient" />

          {/* Close button */}
          <button
            onClick={() => setIsAdminLoginOpen(false)}
            className="absolute top-4 right-4 p-2 text-[#8A8A8A] hover:text-[#FDF8F7] rounded-full hover:bg-[#181212] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Brand Header */}
          <div className="text-center mb-6 pt-2">
            <div className="flex justify-center mb-3">
              <Logo size="sm" showTagline={false} />
            </div>
            <h3 className="font-serif-luxury text-xl font-bold text-[#FDF8F7]">
              Área Administrativa
            </h3>
            <p className="text-xs text-[#8A8A8A] mt-1">
              Acesso restrito para gestão da loja DaFeruri
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-[#8A8A8A] mb-1.5 font-medium">
                E-mail Administrativo
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#E8A09A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@x.com"
                  className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl pl-10 pr-3 py-2.5 text-xs text-[#FDF8F7] placeholder-[#8A8A8A] focus:outline-none focus:border-[#E8A09A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#8A8A8A] mb-1.5 font-medium">
                Senha de Acesso
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#E8A09A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#161111] border border-[#E8A09A]/30 rounded-xl pl-10 pr-3 py-2.5 text-xs text-[#FDF8F7] placeholder-[#8A8A8A] focus:outline-none focus:border-[#E8A09A]"
                />
              </div>
            </div>

            {errorMessage && (
              <div className="p-2.5 rounded-lg bg-rose-950/50 border border-rose-500/40 text-xs text-rose-300">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-rose-gold-gradient text-[#0D0D0D] font-bold text-xs shadow-rose-gold hover:brightness-110 flex items-center justify-center gap-2 cursor-pointer transition-all mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-black" />
                  <span>Autenticando...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>Entrar no Painel</span>
                </>
              )}
            </button>
          </form>

          {/* Helper pre-fill button */}
          <div className="mt-5 pt-4 border-t border-[#E8A09A]/15 text-center">
            <button
              type="button"
              onClick={handleQuickFill}
              className="text-[11px] text-[#E8A09A] hover:underline flex items-center justify-center gap-1 mx-auto"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Usar credenciais padrão (admin@x.com / admin4321)</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
