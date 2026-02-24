"use client";

import React, { useState, useEffect } from 'react';

export default function CommandCTA() {
  const [isHovered, setIsHovered] = useState(false);
  const [typedText, setTypedText] = useState('init trust-resolve --trial');
  const fullText = 'init trust-resolve --trial';

  useEffect(() => {
    if (isHovered) {
      setTypedText('');
      let i = 0;
      const interval = setInterval(() => {
        if (i < fullText.length) {
          setTypedText(fullText.substring(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 50);
      return () => clearInterval(interval);
    } else {
      setTypedText(fullText);
    }
  }, [isHovered]);

  return (
    <section className="w-full border-b border-zinc-800 py-32 lg:py-48 flex items-center justify-center px-4">
      {/* Terminal Box */}
      <div className="w-full max-w-3xl border border-white bg-black flex flex-col">
        {/* Window Chrome */}
        <div className="h-10 border-b border-white flex items-center px-4 relative">
          <div className="flex gap-2 absolute left-4">
            <div className="w-3 h-3 border border-white"></div>
            <div className="w-3 h-3 border border-white"></div>
            <div className="w-3 h-3 border border-white"></div>
          </div>
          <span className="font-mono text-xs text-white w-full text-center">bash - 80x24</span>
        </div>

        {/* Command Area */}
        <div className="p-8 flex flex-col gap-4 min-h-[200px]">
          <span className="font-mono text-zinc-500">
            Diagnostic report complete. System ready for integration.
          </span>
          
          <div className="flex items-center gap-3">
            <span className="font-mono text-white">{`>`}</span>
            <span className="font-mono text-white">{typedText}</span>
            <span className="w-2.5 h-5 bg-white animate-pulse"></span>
          </div>
        </div>

        {/* Action Footer */}
        <div className="border-t border-white flex justify-end">
          <button 
            className="font-mono text-sm bg-white text-black px-8 py-4 hover:bg-black hover:text-white transition-none border-l border-white"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            [ENTER] TO EXECUTE
          </button>
        </div>
      </div>
    </section>
  );
}