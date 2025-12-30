
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface NudgeSectionProps {
  id: string;
  title: string;
  subtitle: string;
  items: any[];
  renderItem: (item: any) => React.ReactNode;
  bg?: string;
}

const NudgeSection: React.FC<NudgeSectionProps> = ({ id, title, subtitle, items, renderItem, bg = 'bg-white' }) => {
  return (
    <section id={id} className={`py-32 border-b border-zinc-100 ${bg}`}>
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-10">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-8xl font-black text-[#E31E24] uppercase italic mb-6 tracking-tighter leading-none">
              ## {title}
            </h2>
            <p className="text-[#003399] text-2xl font-bold uppercase tracking-tight leading-tight">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-24">
          {items.map((item, idx) => (
            <div key={idx} className="flex flex-col group">
              {renderItem(item)}
              <div className="mt-8 border-t border-zinc-100 pt-6">
                <a href="#" className="flex items-center gap-2 text-[#003399] font-black uppercase italic tracking-widest text-sm group-hover:text-[#E31E24] transition-colors">
                  Learn more <ArrowRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NudgeSection;
