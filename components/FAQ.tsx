
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ_DATA = [
  { q: "Qual o prazo de entrega para Paraíba do Sul?", a: "Entregamos em até 24h úteis para toda a região central, com frete totalmente grátis." },
  { q: "Como funciona a garantia dos produtos?", a: "Trabalhamos apenas com marcas originais. Todos os produtos possuem garantia de 90 dias contra defeitos de fabricação." },
  { q: "Posso trocar meu produto se não servir?", a: "Com certeza! A primeira troca é por nossa conta. Você tem até 30 dias para solicitar." },
  { q: "Quais as formas de pagamento aceitas?", a: "Aceitamos todos os cartões, boleto e PIX (com 5% de desconto automático)." }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 nudge-border bg-[#f8f8f8]">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-5xl md:text-6xl font-black text-[#E31E24] uppercase italic mb-16 text-center">
          FAQ
        </h2>
        
        <div className="space-y-4">
          {FAQ_DATA.map((item, idx) => (
            <div key={idx} className="border-b border-zinc-200">
              <button 
                className="w-full py-6 flex justify-between items-center text-left text-xl font-bold text-[#003399] hover:text-[#E31E24] transition-colors"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                {item.q}
                {openIndex === idx ? <Minus size={20} /> : <Plus size={20} />}
              </button>
              {openIndex === idx && (
                <div className="pb-8 text-zinc-600 leading-relaxed animate-in fade-in slide-in-from-top-2">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
