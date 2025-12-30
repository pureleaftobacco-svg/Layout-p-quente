
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="pt-24 pb-40 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col gap-16">
          {/* Spaced Typography Headline */}
          <h1 className="text-6xl md:text-[150px] font-black uppercase italic leading-[0.8] tracking-[-0.06em]">
            <span className="text-[#E31E24] block">CONFORTO</span>
            <span className="text-[#003399] block ml-12 md:ml-32">ABSURDO</span>
            <span className="text-[#E31E24] block">ESTILO</span>
            <span className="text-[#003399] block ml-12 md:ml-64">ÚNICO</span>
          </h1>

          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div className="space-y-12">
              {/* Repeated Emphasis Text Blocks */}
              <div className="space-y-8">
                <p className="text-[#003399] text-2xl md:text-3xl font-black uppercase italic leading-none tracking-tighter">
                  Sempre um passo à frente. Especialistas em conforto e performance desde 1998. Sua jornada merece o melhor.
                </p>
                <p className="text-[#003399] text-2xl md:text-3xl font-black uppercase italic leading-none tracking-tighter opacity-40">
                  Sempre um passo à frente. Especialistas em conforto e performance desde 1998. Sua jornada merece o melhor.
                </p>
              </div>
              
              <div className="pt-4">
                <button className="bg-[#E31E24] text-white text-2xl font-black italic uppercase px-16 py-7 flex items-center gap-4 hover:bg-[#003399] transition-all transform hover:-translate-y-2 shadow-[0_20px_50px_rgba(227,30,36,0.3)]">
                  VEJA MAIS <ArrowRight size={32} />
                </button>
              </div>
            </div>

            {/* Subtle Minimalist Visuals */}
            <div className="relative pt-10">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#FFD700] rounded-full blur-[140px] opacity-20 animate-pulse" />
              <img 
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1200" 
                alt="Product Visual"
                className="relative z-10 w-full rotate-[-15deg] drop-shadow-[0_45px_45px_rgba(0,0,0,0.15)] group-hover:rotate-[-5deg] transition-transform duration-1000"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
