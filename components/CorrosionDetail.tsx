import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, AlertTriangle, Layers, Microscope, Image as ImageIcon, Loader2, Download, Share2 } from 'lucide-react';
import { CorrosionType } from '../types';
import { generateCorrosionImage } from '../services/geminiService';

interface CorrosionDetailProps {
  corrosion: CorrosionType;
  onBack: () => void;
}

export const CorrosionDetail: React.FC<CorrosionDetailProps> = ({ corrosion, onBack }) => {
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateImage = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const material = corrosion.affectedMaterials[0] || 'Steel';
      const base64Image = await generateCorrosionImage(corrosion.name, material);
      if (base64Image) {
        setGeneratedImage(base64Image);
      } else {
        setError("Could not generate image. Please try again.");
      }
    } catch (err) {
      setError("Failed to connect to AI service.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 pb-20">
      <button 
        onClick={onBack}
        className="group flex items-center text-slate-400 hover:text-white mb-8 transition-colors text-sm font-medium"
      >
        <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center mr-3 group-hover:border-orange-500 transition-colors">
            <ArrowLeft size={16} />
        </div>
        Back to Knowledge Hub
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Content */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-mono text-slate-400 mb-4">
                <span>MECHANISM_ID: {corrosion.id.toUpperCase()}</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
              {corrosion.name}
            </h1>
            <div className="glass-card p-6 rounded-2xl border-l-4 border-orange-500 bg-slate-900/40">
               <p className="text-lg text-slate-300 leading-relaxed font-light">
                 {corrosion.description}
               </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <Microscope size={20} />
                </div>
                <h3 className="text-xl font-display font-bold text-white">Failure Mechanism</h3>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 text-slate-300 leading-relaxed">
                {corrosion.mechanism}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-red-900/20 bg-red-950/5 p-6">
               <div className="flex items-center gap-3 mb-4 text-red-400">
                  <AlertTriangle size={20} />
                  <h3 className="font-bold">Root Causes</h3>
              </div>
              <ul className="space-y-3">
                {corrosion.commonCauses.map((cause, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                    {cause}
                  </li>
                ))}
              </ul>
            </div>

             <div className="rounded-2xl border border-green-900/20 bg-green-950/5 p-6">
               <div className="flex items-center gap-3 mb-4 text-green-400">
                  <CheckCircle2 size={20} />
                  <h3 className="font-bold">Mitigation</h3>
              </div>
              <ul className="space-y-3">
                {corrosion.prevention.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                     <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                    <Layers size={18} />
                </div>
                <h3 className="text-lg font-bold text-white">Susceptible Materials</h3>
            </div>
             <div className="flex flex-wrap gap-2">
               {corrosion.affectedMaterials.map((mat, i) => (
                 <span key={i} className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700 hover:border-slate-600 transition-colors">
                   {mat}
                 </span>
               ))}
             </div>
          </div>
        </div>

        {/* Right Column: Simulation */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 space-y-6">
            <div className="rounded-3xl p-1 bg-gradient-to-b from-slate-700 to-slate-900 shadow-2xl">
                <div className="rounded-[1.4rem] bg-[#0B1120] p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-white">Visual Simulation</h3>
                            <p className="text-xs text-slate-500">AI-Generated Failure Analysis</p>
                        </div>
                        {generatedImage && (
                            <div className="flex gap-2">
                                <button className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                                    <Share2 size={16} />
                                </button>
                                <button className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                                    <Download size={16} />
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="aspect-square rounded-2xl bg-black border border-slate-800 relative overflow-hidden group flex items-center justify-center mb-6 shadow-inner shadow-black/50">
                        {/* Scanlines effect */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_50%,rgba(0,0,0,0.2)_50%)] bg-[length:100%_4px] pointer-events-none z-20 opacity-20"></div>
                        
                        {generatedImage ? (
                        <>
                            <img 
                                src={generatedImage} 
                                alt={`AI Generated ${corrosion.name}`} 
                                className="w-full h-full object-cover animate-in fade-in duration-1000 scale-100 group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 border-2 border-white/10 rounded-2xl z-20 pointer-events-none"></div>
                            <div className="absolute bottom-4 right-4 z-20 px-2 py-1 bg-black/70 backdrop-blur text-[10px] font-mono text-orange-400 border border-orange-500/30 rounded">
                                AI_RENDER_PREVIEW
                            </div>
                        </>
                        ) : (
                        <div className="text-center p-6 relative z-10">
                            <div className="relative w-20 h-20 mx-auto mb-6">
                                {isGenerating ? (
                                    <>
                                        <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
                                        <div className="absolute inset-0 border-t-4 border-orange-500 rounded-full animate-spin"></div>
                                    </>
                                ) : (
                                    <div className="w-full h-full rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center">
                                        <ImageIcon className="text-slate-600 opacity-50" size={32} />
                                    </div>
                                )}
                            </div>
                            <p className="text-slate-500 text-sm font-medium">
                            {isGenerating ? (
                                <span className="animate-pulse">Processing material data...</span>
                            ) : (
                                "No simulation data available"
                            )}
                            </p>
                        </div>
                        )}
                    </div>

                    {error && (
                        <div className="mb-4 p-3 rounded-lg bg-red-950/30 border border-red-900/50 text-red-400 text-xs flex items-center gap-2">
                            <AlertTriangle size={14} />
                            {error}
                        </div>
                    )}

                    <button
                        onClick={handleGenerateImage}
                        disabled={isGenerating}
                        className="w-full py-4 rounded-xl bg-white text-slate-950 font-bold hover:bg-orange-50 hover:text-orange-700 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-white/5"
                    >
                        {isGenerating ? (
                        <>
                            <Loader2 className="animate-spin" size={18} />
                            <span>Synthesizing...</span>
                        </>
                        ) : (
                        <>
                            <ImageIcon size={18} />
                            {generatedImage ? 'Regenerate Simulation' : 'Run Visual Simulation'}
                        </>
                        )}
                    </button>
                    
                    <div className="mt-4 flex justify-center items-center gap-2 opacity-50">
                        <div className="h-1 w-1 rounded-full bg-green-500"></div>
                        <span className="text-[10px] text-slate-400 font-mono uppercase">Gemini 2.5 Image Generation API</span>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};