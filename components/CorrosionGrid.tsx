import React from 'react';
import { ArrowUpRight, AlertOctagon } from 'lucide-react';
import { CorrosionType } from '../types';

interface CorrosionGridProps {
  items: CorrosionType[];
  onSelect: (item: CorrosionType) => void;
}

export const CorrosionGrid: React.FC<CorrosionGridProps> = ({ items, onSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {items.map((item) => (
        <div 
          key={item.id}
          onClick={() => onSelect(item)}
          className="glass-card group relative cursor-pointer rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
        >
          {/* Hover Glow Effect */}
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-500/5 blur-3xl group-hover:bg-orange-500/20 transition-colors duration-500"></div>

          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
                <div className={`inline-flex items-center px-2.5 py-0.5 rounded border text-[10px] font-bold uppercase tracking-wider ${
                  item.severity === 'Critical' ? 'bg-red-950/50 text-red-400 border-red-900/50' :
                  item.severity === 'High' ? 'bg-orange-950/50 text-orange-400 border-orange-900/50' :
                  item.severity === 'Medium' ? 'bg-yellow-950/50 text-yellow-400 border-yellow-900/50' :
                  'bg-blue-950/50 text-blue-400 border-blue-900/50'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                     item.severity === 'Critical' ? 'bg-red-500 animate-pulse' :
                     item.severity === 'High' ? 'bg-orange-500' :
                     item.severity === 'Medium' ? 'bg-yellow-500' :
                     'bg-blue-500'
                  }`}></span>
                  {item.severity} Risk
                </div>
                <AlertOctagon className={`text-slate-700 group-hover:text-slate-500 transition-colors`} size={24} />
            </div>

            <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-orange-400 transition-colors">
              {item.name}
            </h3>
            
            <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
              {item.shortDescription}
            </p>

            <div className="pt-4 mt-auto border-t border-slate-800/50 flex items-center justify-between text-slate-500 group-hover:text-white transition-colors">
              <span className="text-xs font-mono">ID: {item.id.toUpperCase()}</span>
              <div className="flex items-center text-xs font-bold uppercase tracking-wider">
                Analyze
                <ArrowUpRight size={14} className="ml-1 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};