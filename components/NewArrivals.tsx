
import React, { useRef } from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const NewArrivals: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-10 border-b border-zinc-800 pb-6">
          <div>
            <h2 className="text-white text-4xl font-black uppercase italic tracking-tighter">
              Lançamentos
            </h2>
            <div className="h-1.5 w-24 bg-[#E31E24] mt-2 rounded-full" />
          </div>
          
          <div className="hidden md:flex gap-4">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center text-white hover:bg-[#E31E24] hover:border-[#E31E24] transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center text-white hover:bg-[#E31E24] hover:border-[#E31E24] transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Carousel / Mobile Scroll */}
        <div 
          ref={scrollRef}
          className="flex md:flex-row flex-col gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide no-scrollbar"
          style={{ scrollbarWidth: 'none' }}
        >
          {PRODUCTS.map((product) => (
            <div key={product.id} className="min-w-[280px] w-full md:w-[320px] lg:w-[350px] snap-start">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
