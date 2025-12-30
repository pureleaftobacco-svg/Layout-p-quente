
import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-zinc-400 pt-20 pb-10 border-t border-zinc-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="bg-[#FFD700] w-10 h-10 flex items-center justify-center rounded-sm">
                <span className="text-black font-black text-xl italic tracking-tighter">PQ</span>
              </div>
              <h4 className="text-white font-bold text-xl uppercase tracking-tighter italic">
                <span className="text-[#E31E24]">Pé</span> Quente
              </h4>
            </div>
            <p className="text-sm leading-relaxed">
              Desde 1998 levando conforto e estilo para seus pés. Somos especialistas em calçados esportivos e casuais das melhores marcas do mundo.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-white hover:bg-[#E31E24] transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-white hover:bg-[#003399] transition-all"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-white hover:bg-red-600 transition-all"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h5 className="text-white font-bold uppercase tracking-widest mb-6 border-b border-zinc-900 pb-2 inline-block">Categorias</h5>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Tênis Corrida</a></li>
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Chinelos & Sliders</a></li>
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Acessórios Esportivos</a></li>
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Outlet %</a></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h5 className="text-white font-bold uppercase tracking-widest mb-6 border-b border-zinc-900 pb-2 inline-block">Ajuda</h5>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Meus Pedidos</a></li>
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Trocas e Devoluções</a></li>
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Trabalhe Conosco</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-white font-bold uppercase tracking-widest mb-6 border-b border-zinc-900 pb-2 inline-block">Contato</h5>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#FFD700] shrink-0" />
                <span>Rua Principal, 123 - Centro<br />Paraíba do Sul, RJ</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#FFD700] shrink-0" />
                <span>(24) 3363-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#FFD700] shrink-0" />
                <span>contato@pequente.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] uppercase tracking-widest font-bold">
          <p>© 2024 Pé Quente Calçados. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <span className="opacity-50">Privacidade</span>
            <span className="opacity-50">Termos</span>
            <span className="opacity-50">Sitemap</span>
          </div>
          <div className="flex items-center gap-4 grayscale opacity-60">
            <img src="https://img.icons8.com/color/48/000000/visa.png" className="h-6" alt="Visa" />
            <img src="https://img.icons8.com/color/48/000000/mastercard.png" className="h-6" alt="Mastercard" />
            <img src="https://img.icons8.com/color/48/000000/pix.png" className="h-6" alt="PIX" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
