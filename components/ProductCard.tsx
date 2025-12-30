
import React from 'react';
import { Product } from '../types';
import { Heart, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-square bg-[#f9f9f9]">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-[#FFD700] text-black font-black text-[10px] uppercase px-3 py-1 italic rounded-sm shadow-sm">
              Novo
            </span>
          )}
          {product.discount && (
            <span className="bg-[#E31E24] text-white font-black text-[10px] uppercase px-3 py-1 italic rounded-sm shadow-sm">
              {product.discount}
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <button className="bg-white p-2 rounded-full shadow-md text-zinc-800 hover:text-[#E31E24]">
            <Heart size={18} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow bg-zinc-900 border-t border-zinc-800">
        <p className="text-[#003399] text-[10px] font-bold uppercase tracking-widest mb-1">{product.brand}</p>
        <h3 className="text-white font-bold text-sm lg:text-base line-clamp-2 mb-3 leading-tight group-hover:text-[#FFD700] transition-colors h-10">
          {product.name}
        </h3>
        
        <div className="mt-auto">
          {product.oldPrice && (
            <p className="text-zinc-500 text-xs line-through mb-0.5">
              R$ {product.oldPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          )}
          <p className="text-[#E31E24] font-black text-xl italic">
            R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <button className="mt-4 w-full bg-[#003399] hover:bg-[#E31E24] text-white font-bold py-3 rounded-sm flex items-center justify-center gap-2 transition-colors uppercase text-xs tracking-widest">
          <ShoppingBag size={16} />
          Comprar
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
