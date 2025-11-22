import React from 'react';
import { AlertTriangle, Search, Cpu, ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-slate-800 bg-[#0B1120]">
      {/* Decorative background effects */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500/20 rounded-full blur-[100px] opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 mix-blend-overlay"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-[80px] opacity-50"></div>
      
      <div className="relative z-10 p-8 md:p-16 lg:p-20 max-w-5xl mx-auto text-center md:text-left">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/30 px-4 py-1.5 text-xs font-bold text-cyan-400 mb-8 backdrop-blur-md animate-in fade-in zoom-in duration-500">
          <Cpu size={14} />
          <span className="tracking-wide">POWERED BY GEMINI 2.5</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 tracking-tight leading-[1.1]">
          Master the Science of <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 drop-shadow-sm">
            Material Degradation
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed md:mx-0 mx-auto">
          The ultimate engineering resource for analyzing, simulating, and preventing corrosion failures. 
          Identify mechanisms instantly with our AI-enhanced database.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
          <button className="group relative flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-orange-600 text-white font-bold shadow-lg shadow-orange-900/20 overflow-hidden transition-all hover:scale-105 hover:shadow-orange-600/40">
             <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
             <span>Explore Library</span>
             <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl border border-slate-700 bg-slate-800/50 text-slate-300 font-medium backdrop-blur-sm transition-colors hover:bg-slate-800 hover:text-white hover:border-slate-600">
            <Search size={18} />
            <span>Search Mechanisms</span>
          </button>
        </div>
      </div>
    </div>
  );
};