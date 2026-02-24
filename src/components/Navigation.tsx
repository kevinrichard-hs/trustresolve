import React from 'react';

export default function Navigation() {
  return (
    <header className="w-full h-16 border-b border-zinc-800 bg-[#09090B] flex items-center justify-between px-4 md:px-8 sticky top-0 z-50">
      {/* Brand Block */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          {/* Sharp geometric SVG Logo */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 2H10V10H2V2Z" fill="white"/>
            <path d="M14 14H22V22H14V14Z" fill="white"/>
            <path d="M14 2H22V10H14V2Z" stroke="white" strokeWidth="2"/>
            <path d="M2 14H10V22H2V14Z" stroke="white" strokeWidth="2"/>
          </svg>
          <span className="font-mono text-white font-medium tracking-tight hidden sm:inline-block">TRUST_RESOLVE</span>
        </div>
        <div className="hidden md:flex items-center gap-2 border-l border-zinc-800 pl-4">
          <div className="w-2 h-2 bg-emerald-500 rounded-none"></div>
          <span className="font-mono text-xs text-zinc-400">[SYS.OK]</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="hidden md:flex items-center gap-8">
        {['VALIDATION', 'CHAOS_TEST', 'MONITORING', 'DOCS'].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="font-mono text-sm text-zinc-400 hover:text-white hover:border-b hover:border-white pb-1 transition-none"
          >
            {link}
          </a>
        ))}
      </nav>

      {/* Action Block */}
      <div className="flex items-center">
        <button className="font-mono text-sm bg-white text-black px-4 py-2 border border-white hover:bg-black hover:text-white transition-none">
          INIT_TRIAL
        </button>
      </div>
    </header>
  );
}