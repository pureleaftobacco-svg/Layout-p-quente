
import React from 'react';
import PromoBar from './components/PromoBar';
import Header from './components/Header';
import Hero from './components/Hero';
import NudgeSection from './components/NudgeSection';
import FAQ from './components/FAQ';
import Logo from './components/Logo';
import { PRODUCTS, CATEGORIES } from './constants';
import { Star, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-[#FFD700] selection:text-black">
      <PromoBar />
      <Header />
      
      <main>
        <Hero />

        {/* ## Marcas Premium Section */}
        <section className="py-32 border-b border-zinc-100 bg-[#003399]">
          <div className="container mx-auto px-6">
            <h2 className="text-white/20 text-center text-xl font-black uppercase tracking-[0.5em] mb-20 italic">
              ## MARCAS PREMIUM
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32">
               {['NIKE', 'ADIDAS', 'MIZUNO', 'ASICS', 'PUMA'].map(brand => (
                 <span key={brand} className="text-white text-4xl md:text-7xl font-black italic tracking-tighter opacity-50 hover:opacity-100 transition-opacity cursor-default">{brand}</span>
               ))}
            </div>
          </div>
        </section>

        {/* ## Lançamentos Section */}
        <NudgeSection 
          id="lançamentos"
          title="Lançamentos"
          subtitle="A vanguarda do footwear mundial agora disponível em Paraíba do Sul. Edições limitadas e tecnologia de ponta."
          items={PRODUCTS.slice(0, 3)}
          renderItem={(p) => (
            <div className="space-y-8">
              <div className="aspect-[4/5] bg-zinc-50 relative overflow-hidden flex items-center justify-center p-12">
                <img src={p.image} alt={p.name} className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-110" />
                {p.isNew && <span className="absolute top-0 left-0 bg-[#FFD700] text-black font-black text-xs px-5 py-3 uppercase italic">Novo</span>}
                {p.discount && <span className="absolute bottom-0 right-0 bg-[#E31E24] text-white font-black text-xs px-5 py-3 uppercase italic">{p.discount}</span>}
              </div>
              <h3 className="text-4xl font-black text-[#003399] uppercase italic tracking-tighter leading-none">{p.name}</h3>
              <p className="text-[#E31E24] font-black text-3xl italic">R$ {p.price.toLocaleString('pt-BR')}</p>
            </div>
          )}
        />

        {/* Emphasis Block: Repeated Value Prop */}
        <section className="py-40 border-b border-zinc-100 bg-[#fdfdfd]">
          <div className="container mx-auto px-6 max-w-5xl text-center space-y-12">
             <h2 className="text-5xl md:text-8xl font-black text-[#003399] uppercase italic leading-[0.85] tracking-tighter">
              Sempre um passo à frente.<br />
              <span className="text-[#E31E24]">Sempre um passo à frente.</span><br />
              Sempre um passo à frente.
             </h2>
             <div className="pt-8">
                <a href="#" className="inline-flex items-center gap-4 text-[#003399] font-black text-xl uppercase tracking-widest border-b-4 border-[#E31E24] pb-2 hover:text-[#E31E24] transition-all">
                  Descubra Nossa História <ArrowRight />
                </a>
             </div>
          </div>
        </section>

        {/* ## Categorias Section */}
        <NudgeSection 
          id="categorias"
          title="Categorias"
          subtitle="Curadoria rigorosa para todos os estilos. Da corrida matinal ao casual de final de semana."
          items={CATEGORIES}
          renderItem={(c) => (
            <div className="space-y-6">
              <div className="aspect-square bg-zinc-950 relative flex items-center justify-center overflow-hidden group">
                <img src={c.image} alt={c.name} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-70 transition-opacity duration-500" />
                <h3 className="relative z-10 text-5xl md:text-6xl font-black text-white uppercase italic tracking-tighter text-center px-4">
                  {c.name}
                </h3>
              </div>
            </div>
          )}
          bg="bg-white"
        />

        {/* FAQ Section */}
        <FAQ />

        {/* Blog Previews */}
        <NudgeSection 
          id="blog"
          title="Vibe"
          subtitle="O pulso da cultura sneakerhead. Tendências, reviews e lifestyle."
          items={[
            { title: "Review: Mizuno Wave Prophecy 12 - O Rei do Amortecimento", date: "24 MAI" },
            { title: "Sneaker Trends: O que esperar do Inverno 2024", date: "18 MAI" },
            { title: "Guia: Como limpar seus tênis brancos sem danificar", date: "05 MAI" }
          ]}
          renderItem={(post) => (
            <div className="space-y-6">
              <span className="text-[#E31E24] font-black text-sm uppercase tracking-[0.4em]">{post.date}</span>
              <h3 className="text-4xl font-black text-[#003399] uppercase italic leading-[0.9] tracking-tighter">{post.title}</h3>
            </div>
          )}
          bg="bg-[#fcfcfc]"
        />
      </main>

      {/* Footer */}
      <footer className="bg-black py-40 px-6 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 mb-32">
            <div className="space-y-12">
              <Logo size="lg" />
              <p className="text-zinc-500 text-3xl font-black uppercase italic leading-none tracking-tighter max-w-sm">
                ESPECIALISTAS EM CONFORTO E PERFORMANCE DESDE 1998.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-16">
              <div className="space-y-8">
                <h4 className="font-black uppercase italic tracking-widest text-[#E31E24] text-xl">Loja</h4>
                <ul className="space-y-6 text-zinc-400 font-black uppercase text-xs tracking-[0.3em]">
                  <li><a href="#" className="hover:text-white transition-colors">Produtos</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Lançamentos</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Sobre</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Outlet</a></li>
                </ul>
              </div>
              <div className="space-y-8">
                <h4 className="font-black uppercase italic tracking-widest text-[#E31E24] text-xl">Redes</h4>
                <ul className="space-y-6 text-zinc-400 font-black uppercase text-xs tracking-[0.3em]">
                  <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">WhatsApp</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">TikTok</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Youtube</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-20 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-10 text-[11px] font-black uppercase tracking-[0.5em] text-zinc-700">
            <p>© 2024 PÉ QUENTE CALÇADOS LTDA. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-16">
              <a href="#" className="hover:text-white transition-colors">PRIVACIDADE</a>
              <a href="#" className="hover:text-white transition-colors">TERMOS</a>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        h1, h2, h3, button, span { font-family: 'Inter', sans-serif; }
        .group:hover .group-hover\\:opacity-70 { opacity: 0.7; }
        ::-moz-selection { background: #FFD700; color: #000; }
        ::selection { background: #FFD700; color: #000; }
      `}</style>
    </div>
  );
};

export default App;
