
import React from 'react';

const MidBanner: React.FC = () => {
  return (
    <section className="py-16 bg-black">
      <div className="container mx-auto px-4">
        <div className="bg-[#003399] rounded-2xl overflow-hidden relative p-12 lg:p-20 text-center lg:text-left">
          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#002673] -skew-x-12 translate-x-1/4 hidden lg:block" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4">
              <h2 className="text-white text-4xl lg:text-6xl font-black uppercase italic leading-tight">
                Você merece o <br className="hidden lg:block" />
                <span className="text-[#FFD700]">melhor conforto</span>
              </h2>
              <p className="text-blue-100 text-lg lg:text-xl font-medium max-w-xl">
                Confira nossa seleção exclusiva de calçados premium com tecnologia de ponta para o seu dia a dia.
              </p>
            </div>
            
            <button className="bg-[#FFD700] hover:bg-white text-black font-black text-2xl px-12 py-5 uppercase italic transition-all transform hover:scale-105 active:scale-95 shadow-xl">
              CONFIRA AGORA!
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MidBanner;
