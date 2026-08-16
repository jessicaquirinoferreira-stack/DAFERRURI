import React from 'react';
import { Crown, Sparkles } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  showTagline = true, 
  className = '',
  onClick 
}) => {
  const sizeMap = {
    sm: { circle: 'w-9 h-9', title: 'text-lg', crown: 'w-3.5 h-3.5', tag: 'text-[7px]' },
    md: { circle: 'w-11 h-11', title: 'text-xl', crown: 'w-4 h-4', tag: 'text-[8.5px]' },
    lg: { circle: 'w-14 h-14', title: 'text-2xl', crown: 'w-5 h-5', tag: 'text-[10px]' },
    xl: { circle: 'w-20 h-20', title: 'text-3xl', crown: 'w-7 h-7', tag: 'text-xs' }
  };

  const current = sizeMap[size];

  return (
    <div 
      id="brand-logo-container"
      onClick={onClick}
      className={`inline-flex items-center gap-3 select-none cursor-pointer transition-all duration-300 hover:opacity-95 ${className}`}
    >
      {/* Black Circular Badge with Rose Gold Metallic Rim */}
      <div className={`relative ${current.circle} rounded-full bg-[#111111] border-2 border-[#E8A09A] flex items-center justify-center shadow-rose-gold-sm flex-shrink-0 group`}>
        <div className="absolute inset-0.5 rounded-full border border-[#F5C4BC]/30 pointer-events-none" />
        
        {/* Crown Icon */}
        <div className="flex flex-col items-center justify-center">
          <Crown className={`${current.crown} text-[#E8A09A] transition-transform group-hover:scale-110`} />
          <span className="font-cinzel text-[10px] font-bold tracking-wider text-[#F5C4BC] leading-none mt-0.5">D'F</span>
        </div>
      </div>

      {/* Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className={`font-serif-luxury font-bold tracking-tight text-rose-gold-metallic ${current.title}`}>
            DaFeruri
          </span>
          <Sparkles className="w-3.5 h-3.5 text-[#E8A09A] animate-pulse" />
        </div>
        {showTagline && (
          <span className={`font-cinzel uppercase tracking-[0.2em] text-[#E8A09A]/80 font-medium ${current.tag}`}>
            BELEZA • CONFIANÇA • REALCE
          </span>
        )}
      </div>
    </div>
  );
};
