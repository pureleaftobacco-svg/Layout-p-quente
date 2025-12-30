
import React from 'react';
import { CATEGORIES } from '../constants';

const Categories: React.FC = () => {
  return (
    <section className="py-20 bg-zinc-950">
      <div className="container mx-auto px-4">
        <h2 className="text-white text-4xl font-black uppercase italic tracking-tighter mb-12 text-center lg:text-left">
          Categorias
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <div 
              key={cat.id} 
              className="relative h-96 group overflow-hidden rounded-lg cursor-pointer"
            >
              <img 
                src={cat.image} 
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-white font-black text-2xl uppercase italic group-hover:text-[#FFD700] transition-colors">
                  {cat.name}
                </h3>
                <div className="h-1 w-0 group-hover:w-full bg-[#E31E24] transition-all duration-300 mt-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
