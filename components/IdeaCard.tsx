
import React, { useState } from 'react';
import { ViralIdea } from '../types';

interface IdeaCardProps {
  idea: ViralIdea;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea }) => {
  const [copied, setCopied] = useState(false);

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'Curiosity': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Controversy': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Emotion': return 'bg-pink-500/20 text-pink-400 border-pink-500/30';
      case 'Value': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-zinc-500/20 text-zinc-400 border-zinc-500/30';
    }
  };

  const copyFullThread = () => {
    const text = idea.thread.join('\n\n---\n\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-morphism rounded-3xl p-6 flex flex-col h-full border border-zinc-800 hover:border-violet-500/40 transition-all duration-500 group relative">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 rounded border ${getBadgeColor(idea.psychologyType)}`}>
            {idea.psychologyType}
          </span>
          <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest bg-zinc-800/50 px-2 py-1 rounded border border-zinc-700/50">
            {idea.thread.length} PARTS
          </span>
        </div>
        <button 
          onClick={copyFullThread}
          className="p-2 rounded-xl bg-zinc-800/80 hover:bg-white hover:text-black transition-all text-zinc-400 border border-zinc-700 flex items-center space-x-2 px-3"
          title="Copy Full Thread"
        >
          <span className="text-[10px] font-black uppercase tracking-widest">
            {copied ? 'Copied' : 'Copy Thread'}
          </span>
          {!copied && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
          )}
        </button>
      </div>

      <div className="mb-6">
        <h3 className="text-2xl font-black text-white leading-tight mb-2 tracking-tight group-hover:text-violet-400 transition-colors">
          {idea.hook}
        </h3>
        <p className="text-[11px] text-zinc-500 uppercase tracking-[0.15em] font-bold">{idea.angle}</p>
      </div>

      <div className="flex-grow space-y-4 mb-6 overflow-y-auto max-h-[400px] scrollbar-hide pr-2">
        {idea.thread.map((part, index) => (
          <div key={index} className="relative pl-6 border-l border-zinc-800 pb-2 last:pb-0">
            <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-700 border border-zinc-900 group-hover:bg-violet-500/50 transition-colors"></div>
            <div className="text-[10px] font-black text-zinc-600 uppercase mb-1 tracking-widest">Part {index + 1}</div>
            <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap font-medium bg-zinc-900/40 p-3 rounded-xl border border-zinc-800/50">
              {part}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-4 pt-4 border-t border-zinc-800/50">
        <div className="flex items-start space-x-3 text-violet-400 bg-violet-400/5 px-4 py-3 rounded-2xl border border-violet-400/10 shadow-inner">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest text-violet-500 mb-1">Growth Strategy</div>
            <p className="text-xs text-zinc-400 leading-relaxed italic">{idea.strategy}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdeaCard;
