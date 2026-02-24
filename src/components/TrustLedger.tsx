import React from 'react';

export default function TrustLedger() {
  return (
    <section className="w-full border-b border-zinc-800">
      {/* Ledger Header */}
      <div className="h-12 border-b border-zinc-800 flex items-center justify-between px-4 md:px-8 bg-[#09090B]">
        <span className="font-mono text-xs text-zinc-500">
          {new Date().toISOString().replace('T', ' ').substring(0, 19)} UTC
        </span>
        <span className="font-mono text-xs text-white tracking-widest">
          [VERIFIED_ENTERPRISE_DEPLOYMENTS]
        </span>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {[
          { name: 'ACME_CORP', uptime: '99.99%' },
          { name: 'GLOBEX', uptime: '99.99%' },
          { name: 'SOYUZ', uptime: '99.99%' },
          { name: 'INITECH', uptime: '99.99%' },
          { name: 'UMBRELLA', uptime: '99.99%' },
          { name: 'WAYLAND', uptime: '99.99%' },
        ].map((company, index) => (
          <div
            key={company.name}
            className={`aspect-square flex flex-col items-center justify-center border-zinc-800 relative group ${
              index !== 0 ? 'border-l' : ''
            } ${index > 1 ? 'border-t md:border-t-0' : ''} ${
              index > 2 ? 'lg:border-t-0' : ''
            }`}
          >
            {/* Logo Placeholder */}
            <div className="w-16 h-16 border border-zinc-700 flex items-center justify-center mb-4 group-hover:border-white transition-none">
              <span className="font-mono text-xs text-zinc-500 group-hover:text-white transition-none">
                {company.name.substring(0, 3)}
              </span>
            </div>
            
            {/* Uptime Metric */}
            <span className="font-mono text-[10px] text-zinc-600 absolute bottom-4">
              {company.uptime} // SECURE
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}