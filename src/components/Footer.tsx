import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#09090B]">
      {/* Main Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-zinc-800">
        {/* Brand Column */}
        <div className="col-span-2 lg:col-span-1 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-zinc-800 flex flex-col justify-between min-h-[240px]">
          <div className="flex items-center gap-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 2H10V10H2V2Z" fill="white"/>
              <path d="M14 14H22V22H14V14Z" fill="white"/>
              <path d="M14 2H22V10H14V2Z" stroke="white" strokeWidth="2"/>
              <path d="M2 14H10V22H2V14Z" stroke="white" strokeWidth="2"/>
            </svg>
            <span className="font-mono text-white font-medium tracking-tight">TRUST_RESOLVE</span>
          </div>
          
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs text-zinc-500">© 2026 TRUST_RESOLVE INC.</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-none"></div>
              <span className="font-mono text-xs text-zinc-400">ALL SYSTEMS OPERATIONAL</span>
            </div>
          </div>
        </div>

        {/* Link Column 1 */}
        <div className="p-8 lg:p-12 border-r border-zinc-800 flex flex-col gap-4">
          <span className="font-mono text-xs text-white mb-4">[PLATFORM]</span>
          {['Code Validation', 'Chaos Testing', 'Production Monitoring', 'Integrations'].map((link) => (
            <a key={link} href="#" className="font-mono text-sm text-zinc-500 hover:text-white transition-none">
              {link}
            </a>
          ))}
        </div>

        {/* Link Column 2 */}
        <div className="p-8 lg:p-12 border-r border-zinc-800 flex flex-col gap-4">
          <span className="font-mono text-xs text-white mb-4">[RESOURCES]</span>
          {['Documentation', 'API Reference', 'Security Whitepaper', 'Changelog'].map((link) => (
            <a key={link} href="#" className="font-mono text-sm text-zinc-500 hover:text-white transition-none">
              {link}
            </a>
          ))}
        </div>

        {/* Link Column 3 */}
        <div className="p-8 lg:p-12 flex flex-col gap-4">
          <span className="font-mono text-xs text-white mb-4">[COMPANY]</span>
          {['About', 'Careers', 'Privacy Policy', 'Terms of Service'].map((link) => (
            <a key={link} href="#" className="font-mono text-sm text-zinc-500 hover:text-white transition-none">
              {link}
            </a>
          ))}
        </div>
      </div>

      {/* Termination Line */}
      <div className="h-12 flex items-center justify-between px-4 md:px-8">
        <span className="font-mono text-xs text-zinc-600">END_OF_REPORT</span>
        <span className="font-mono text-xs text-zinc-600">CONNECTION_SECURE</span>
      </div>
    </footer>
  );
}