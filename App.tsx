import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CorrosionGrid } from './components/CorrosionGrid';
import { CorrosionDetail } from './components/CorrosionDetail';
import { ChatWidget } from './components/ChatWidget';
import { CORROSION_DATA } from './constants';
import { CorrosionType } from './types';

const App: React.FC = () => {
  const [activeCorrosion, setActiveCorrosion] = useState<CorrosionType | null>(null);
  const [view, setView] = useState<'home' | 'detail'>('home');

  const handleSelectCorrosion = (corrosion: CorrosionType) => {
    setActiveCorrosion(corrosion);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setView('home');
    setActiveCorrosion(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#020617] text-slate-100 selection:bg-orange-500/30 selection:text-orange-200 font-sans overflow-x-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.15]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-[#020617]/80 to-[#020617]"></div>
      </div>

      <Header onViewChange={setView} currentView={view} />
      
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {view === 'home' && (
          <div className="animate-in fade-in duration-700 slide-in-from-bottom-4">
            <Hero />
            <div className="mt-20">
              <div className="flex items-end justify-between mb-10 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-3xl font-display font-bold text-white tracking-tight">
                    Corrosion Library
                  </h2>
                  <p className="text-slate-400 mt-2">Select a mechanism to analyze properties and generate simulations.</p>
                </div>
                <div className="hidden md:block text-sm text-slate-500 font-mono">
                  {CORROSION_DATA.length} ENTRIES INDEXED
                </div>
              </div>
              <CorrosionGrid 
                items={CORROSION_DATA} 
                onSelect={handleSelectCorrosion} 
              />
            </div>
          </div>
        )}

        {view === 'detail' && activeCorrosion && (
          <CorrosionDetail 
            corrosion={activeCorrosion} 
            onBack={handleBack} 
          />
        )}
      </main>

      <ChatWidget />

      <footer className="relative z-10 bg-[#020617] py-10 border-t border-slate-800/50 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm mb-2">© 2024 CorrosionGuard AI. Engineering Intelligence.</p>
          <div className="flex justify-center gap-4 text-xs text-slate-600">
             <span>Powered by Gemini 2.5 Flash</span>
             <span>•</span>
             <span>Scientific Visualization Engine</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;