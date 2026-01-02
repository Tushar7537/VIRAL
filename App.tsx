
import React, { useState } from 'react';
import { ViralIdea, PsychologyVibe, GenerationParams } from './types';
import { generateViralIdeas } from './services/geminiService';
import IdeaCard from './components/IdeaCard';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState<ViralIdea[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const [params, setParams] = useState<GenerationParams>({
    niche: '',
    audience: '',
    vibe: 'Mixed'
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!params.niche || !params.audience) {
      setError("Please fill in both niche and audience fields.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await generateViralIdeas(params);
      setIdeas(result);
    } catch (err: any) {
      setError(err.message || "Failed to generate thread sequences. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060608] text-zinc-100 pb-20 selection:bg-violet-500/30">
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-violet-600/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[150px] rounded-full"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 pt-20 pb-16 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center space-x-2 px-5 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-8 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
          </span>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-violet-300">Ghostwriter Engine v3.0</span>
        </div>
        <h1 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter leading-[0.85] text-white">
          Viral <span className="gradient-text">Threads.</span><br/>
          No Friction.
        </h1>
        <p className="text-zinc-400 text-lg md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed opacity-80">
          I generate high-retention multi-part thread sequences designed to explode your reach. 
          Hooks, value, and conversion—all handled.
        </p>
      </header>

      {/* Main UI */}
      <main className="relative z-10 px-6 max-w-7xl mx-auto">
        {/* Control Panel */}
        <section className="glass-morphism p-10 rounded-[3rem] border border-zinc-800 shadow-2xl mb-16 relative overflow-hidden group">
          <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end relative z-10">
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-1">Niche Strategy</label>
              <input 
                type="text" 
                placeholder="e.g. Health Optimization"
                className="w-full bg-zinc-900/60 border border-zinc-700/50 rounded-2xl px-6 py-5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition-all placeholder:text-zinc-600 font-semibold"
                value={params.niche}
                onChange={(e) => setParams(prev => ({ ...prev, niche: e.target.value }))}
              />
            </div>
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-1">Ideal Reader</label>
              <input 
                type="text" 
                placeholder="e.g. High-performers"
                className="w-full bg-zinc-900/60 border border-zinc-700/50 rounded-2xl px-6 py-5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition-all placeholder:text-zinc-600 font-semibold"
                value={params.audience}
                onChange={(e) => setParams(prev => ({ ...prev, audience: e.target.value }))}
              />
            </div>
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-1">Psychological Hook</label>
              <select 
                className="w-full bg-zinc-900/60 border border-zinc-700/50 rounded-2xl px-6 py-5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition-all font-semibold cursor-pointer appearance-none"
                value={params.vibe}
                onChange={(e) => setParams(prev => ({ ...prev, vibe: e.target.value as PsychologyVibe }))}
              >
                <option value="Mixed">Mixed Psychological Triggers</option>
                <option value="Curiosity">Curiosity Gap Focus</option>
                <option value="Controversy">Controversial Polarizing Views</option>
                <option value="Emotion">Deep Emotional Connection</option>
                <option value="Value">High-Utility Value Thread</option>
              </select>
            </div>
            <div className="md:col-span-3 pt-4">
              <button 
                type="submit"
                disabled={loading}
                className="w-full group bg-white text-black hover:bg-violet-400 transition-all duration-500 py-6 rounded-2xl font-black uppercase tracking-[0.3em] shadow-[0_0_30px_rgba(255,255,255,0.1)] flex items-center justify-center space-x-4 overflow-hidden"
              >
                {loading ? (
                  <span>Scripting the sequence...</span>
                ) : (
                  <>
                    <span>Generate Viral Threads</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform group-hover:translate-x-3 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>
          {error && <div className="mt-8 text-red-400 text-center font-black bg-red-400/10 py-4 rounded-2xl border border-red-400/20 text-xs uppercase tracking-widest">{error}</div>}
        </section>

        {/* Results Grid */}
        <section className="relative z-10">
          {ideas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {ideas.map((idea) => (
                <IdeaCard key={idea.id} idea={idea} />
              ))}
            </div>
          ) : !loading && (
            <div className="text-center py-32 border-2 border-dashed border-zinc-800/50 rounded-[4rem] opacity-30 flex flex-col items-center">
              <h2 className="text-3xl font-black text-zinc-500 tracking-tighter uppercase mb-4">Feed the Beast.</h2>
              <p className="text-zinc-600 max-w-sm font-bold uppercase tracking-widest text-[10px]">Your competitors are posting. You should be generating.</p>
            </div>
          )}
        </section>
      </main>

      <footer className="mt-32 px-6 max-w-7xl mx-auto text-center opacity-20">
        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.5em]">
          ViralStrategist AI &bull; Master of the Attention Economy &bull; 2024
        </p>
      </footer>
    </div>
  );
};

export default App;
