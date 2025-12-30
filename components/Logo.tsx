
import React from 'react';

const Logo: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => {
  const isLarge = size === 'lg';
  
  return (
    <div className="flex items-center gap-4 select-none group">
      {/* 
        YELLOW SQUARE WITH INTERTWINED LETTERS
        Recreated with precision to match the provided logo image:
        - Red 'P' overlapping Blue 'Q'
        - Solid Yellow Square background
      */}
      <div className={`${isLarge ? 'w-24 h-24' : 'w-12 h-12'} bg-[#FFD700] relative flex items-center justify-center shrink-0 border border-black/5`}>
        {/* The 'P' */}
        <span className={`absolute ${isLarge ? 'text-6xl -top-1 -left-1' : 'text-3xl top-[-2px] left-[2px]'} font-black italic text-[#E31E24] leading-none z-10`}>
          P
        </span>
        {/* The 'Q' */}
        <span className={`absolute ${isLarge ? 'text-6xl -bottom-1 -right-1' : 'text-3xl bottom-[-2px] right-[2px]'} font-black italic text-[#003399] leading-none z-20`}>
          Q
        </span>
      </div>
      
      {/* 
        BRAND TEXT: Pé Quente CALÇADOS
        - 'P' (red), 'é' (blue), 'Q' (red), 'uente' (blue)
        - 'CALÇADOS' (blue uppercase)
      */}
      <div className={`flex flex-col leading-none font-black uppercase tracking-tighter ${isLarge ? 'text-6xl' : 'text-2xl md:text-3xl'}`}>
        <div className="flex">
          <span className="text-[#E31E24]">P</span>
          <span className="text-[#003399]">é</span>
          <span className="ml-2 text-[#E31E24]">Q</span>
          <span className="text-[#003399]">uente</span>
        </div>
        <div className={`text-[#003399] font-black tracking-[0.25em] ${isLarge ? 'text-2xl mt-2' : 'text-[10px] md:text-xs mt-1'}`}>
          CALÇADOS
        </div>
      </div>
    </div>
  );
};

export default Logo;
