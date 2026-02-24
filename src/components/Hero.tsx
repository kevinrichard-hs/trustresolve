import React from 'react';
import HeroVisualAnchor from './HeroVisualAnchor';

export default function Hero() {
  return (
    <section className="w-full min-h-[calc(100vh-4rem)] border-b border-zinc-800 grid grid-cols-1 lg:grid-cols-2">
      {/* Narrative Column (Left) */}
      <div className="flex flex-col justify-center p-8 lg:p-16 border-b lg:border-b-0 lg:border-r border-zinc-800">
        <div className="mb-8">
          <span className="font-mono text-sm text-zinc-500">{`>`} TR_EXEC // V.2.4.1</span>
        </div>
        
        <h1 className="text-5xl lg:text-7xl font-medium tracking-tight leading-[1.1] mb-6 text-white">
          We show you what does break, and fix it.
        </h1>
        
        <p className="font-mono text-lg text-zinc-400 mb-12 max-w-xl leading-relaxed">
          Continuous proof of correctness via sandbox execution, chaos testing, and runtime monitoring.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="font-mono text-sm bg-white text-black px-6 py-3 border border-white hover:bg-black hover:text-white transition-none">
            EXECUTE_PROOF
          </button>
          <button className="font-mono text-sm bg-transparent text-white px-6 py-3 border border-zinc-700 hover:border-white transition-none">
            VIEW_LOGS
          </button>
        </div>
      </div>

      {/* Artifact Column (Right) */}
      <div className="bg-black flex flex-col h-[60vh] lg:h-auto">
        {/* Terminal Header */}
        <div className="h-12 border-b border-zinc-800 flex items-center px-4 justify-between bg-[#09090B]">
          <div className="flex gap-2">
            <div className="w-3 h-3 border border-zinc-600"></div>
            <div className="w-3 h-3 border border-zinc-600"></div>
            <div className="w-3 h-3 border border-zinc-600"></div>
          </div>
          <span className="font-mono text-xs text-zinc-500">/src/auth/token.rs</span>
          <div className="w-12"></div> {/* Spacer for centering */}
        </div>

        {/* Split-Pane Workspace */}
        <div className="flex-1 grid grid-rows-2 relative">
          <HeroVisualAnchor />
        </div>
      </div>
    </section>
  );
}