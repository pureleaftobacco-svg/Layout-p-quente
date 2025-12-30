
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-zinc-100 py-4">
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo Left */}
        <div className="flex-1">
          <Logo />
        </div>

        {/* Navigation Centered */}
        <nav className="hidden lg:flex items-center justify-center flex-1 space-x-8">
          {['Produtos', 'Lançamentos', 'Sobre', 'FAQ', 'Blog'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-[#003399] font-bold text-sm uppercase tracking-widest hover:text-[#E31E24] transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Account / Cart Right */}
        <div className="flex-1 flex items-center justify-end gap-6">
          <a href="#" className="hidden sm:block text-[#003399] font-black text-sm uppercase tracking-widest border-b-2 border-transparent hover:border-[#E31E24] transition-all">
            Minha Conta
          </a>
          <button className="bg-[#E31E24] text-white px-8 py-3 rounded-full font-black text-sm uppercase italic tracking-widest hover:bg-[#003399] transition-all transform hover:scale-105 shadow-xl">
            Carrinho (0)
          </button>
          <button className="lg:hidden ml-2 text-[#003399]" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t p-8 animate-in slide-in-from-top flex flex-col gap-6">
          {['Produtos', 'Lançamentos', 'Sobre', 'FAQ', 'Blog'].map((item) => (
            <a key={item} href="#" className="text-[#003399] font-black text-3xl uppercase italic" onClick={() => setIsOpen(false)}>
              {item}
            </a>
          ))}
          <a href="#" className="text-[#E31E24] font-black text-xl uppercase italic">Minha Conta</a>
        </div>
      )}
    </header>
  );
};

export default Header;
