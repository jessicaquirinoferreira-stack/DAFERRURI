import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const HeroBanner: React.FC = () => {
  const { banners, setSelectedCategory, setActiveView } = useStore();
  const activeBanners = banners.filter((b) => b.isActive).sort((a, b) => (a.order || 0) - (b.order || 0));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto slide interval
  useEffect(() => {
    if (activeBanners.length <= 1 || isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
    }, 5500);

    return () => clearInterval(interval);
  }, [activeBanners.length, isPaused]);

  if (activeBanners.length === 0) return null;

  const currentBanner = activeBanners[currentIndex] || activeBanners[0];

  const handleCtaClick = (link: string) => {
    setActiveView('store');
    if (link === 'Maquiagem' || link === 'Cosméticos' || link === 'Acessórios' || link === 'Perfumes') {
      setSelectedCategory(link);
    } else {
      setSelectedCategory('Todos');
    }

    const vitrine = document.getElementById('vitrine-section');
    if (vitrine) {
      vitrine.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
  };

  return (
    <section 
      id="hero-banner-carousel"
      className="relative w-full overflow-hidden bg-[#0D0D0D] border-b border-[#E8A09A]/20 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative min-h-[480px] sm:min-h-[540px] md:min-h-[600px] flex items-center justify-center">
        
        {/* Slide Image with Overlay */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBanner.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute inset-0 z-0"
          >
            <img
              src={currentBanner.imageUrl}
              alt={currentBanner.title}
              className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-[1.05]"
              loading="eager"
            />
            {/* Dark & Rose Gold Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/50" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#E8A09A]/10 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </AnimatePresence>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${currentBanner.id}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="max-w-2xl text-left"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A1414]/80 border border-[#E8A09A]/40 backdrop-blur-md mb-4 shadow-rose-gold-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#E8A09A]" />
                <span className="font-cinzel text-xs font-semibold tracking-wider text-[#F5C4BC] uppercase">
                  Destaques Exclusivos DaFeruri
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#FDF8F7] leading-tight tracking-tight mb-4 drop-shadow-md">
                {currentBanner.title}
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base md:text-lg text-[#FDF8F7]/85 font-light leading-relaxed mb-8 max-w-xl">
                {currentBanner.subtitle}
              </p>

              {/* CTA Button */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  id={`cta-banner-btn-${currentIndex}`}
                  onClick={() => handleCtaClick(currentBanner.buttonLink)}
                  className="px-7 py-3.5 rounded-full bg-rose-gold-gradient text-[#0D0D0D] font-semibold text-sm tracking-wide shadow-rose-gold hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 group cursor-pointer"
                >
                  <span>{currentBanner.buttonText || 'Conferir Vitrine'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  onClick={() => handleCtaClick('Todos')}
                  className="px-6 py-3.5 rounded-full bg-[#111111]/70 border border-[#E8A09A]/40 text-[#F5C4BC] hover:text-[#FFFFFF] hover:border-[#E8A09A] hover:bg-[#1A1414] backdrop-blur-sm text-sm font-medium transition-all"
                >
                  Ver Todos os Produtos
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Arrow Controls */}
        {activeBanners.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-[#111111]/80 hover:bg-[#E8A09A] text-[#FDF8F7] hover:text-[#0D0D0D] border border-[#E8A09A]/30 backdrop-blur-md transition-all shadow-md"
              aria-label="Slide anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-[#111111]/80 hover:bg-[#E8A09A] text-[#FDF8F7] hover:text-[#0D0D0D] border border-[#E8A09A]/30 backdrop-blur-md transition-all shadow-md"
              aria-label="Próximo slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Progress Dots Indicator */}
        {activeBanners.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 bg-[#0D0D0D]/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#E8A09A]/20">
            {activeBanners.map((_, idx) => (
              <button
                key={`dot-${idx}`}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all duration-300 rounded-full ${
                  currentIndex === idx
                    ? 'w-7 h-2 bg-rose-gold-gradient shadow-rose-gold-sm'
                    : 'w-2 h-2 bg-[#FDF8F7]/30 hover:bg-[#F5C4BC]/60'
                }`}
                aria-label={`Ir para banner ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
