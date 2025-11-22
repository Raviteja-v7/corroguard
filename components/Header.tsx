import React from 'react';
import { Beaker, Menu, X, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onViewChange: (view: 'home') => void;
  currentView: 'home' | 'detail';
}

export const Header: React.FC<HeaderProps> = ({ onViewChange, currentView }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onViewChange('home')}
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-orange-600 text-white shadow-lg shadow-orange-600/20 group-hover:shadow-orange-600/40 transition-all duration-300 group-hover:scale-105">
            <ShieldCheck size={24} />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full border-2 border-[#020617]"></div>
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-white tracking-tight leading-none group-hover:text-orange-400 transition-colors">
              CorrosionGuard
            </h1>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">AI Knowledge Hub</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <button 
            onClick={() => onViewChange('home')}
            className={`relative py-2 transition-colors hover:text-white ${currentView === 'home' ? 'text-white' : ''}`}
          >
            Library
            {currentView === 'home' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500 rounded-full shadow-[0_0_10px_rgba(249,115,22,0.8)]"></span>
            )}
          </button>
          <button className="hover:text-white transition-colors opacity-60 cursor-not-allowed" disabled>
            Standards (ISO/ASTM)
          </button>
          <button className="hover:text-white transition-colors opacity-60 cursor-not-allowed" disabled>
            Material Selector
          </button>
          <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-orange-500/30 transition-all text-white">
            Sign In
          </button>
        </nav>

        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-300 p-2">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#020617] p-4 space-y-4 animate-in slide-in-from-top-5">
          <button 
            onClick={() => { onViewChange('home'); setIsMenuOpen(false); }}
            className="block w-full text-left py-2 text-slate-300 hover:text-orange-400"
          >
            Library
          </button>
          <button className="block w-full text-left py-2 text-slate-500">Standards</button>
          <button className="block w-full text-left py-2 text-slate-500">Sign In</button>
        </div>
      )}
    </header>
  );
};