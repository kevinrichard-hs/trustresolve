"use client";

import React, { useEffect, useState } from 'react';
import LifecycleValidationAnchor from './LifecycleValidationAnchor';
import LifecycleChaosAnchor from './LifecycleChaosAnchor';
import LifecycleMonitoringAnchor from './LifecycleMonitoringAnchor';

export default function LifecycleWalkthrough() {
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.lifecycle-section');
      let current = 0;
      
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2) {
          current = index;
        }
      });
      
      setActiveNode(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="w-full border-b border-zinc-800 grid grid-cols-1 lg:grid-cols-[30%_70%]">
      {/* Tracker Rail (Left) */}
      <div className="hidden lg:block border-r border-zinc-800 bg-[#09090B] sticky top-16 h-[calc(100vh-4rem)] p-8">
        <div className="mb-12">
          <span className="font-mono text-sm text-zinc-500">{`>`} LIFECYCLE_TRACE</span>
        </div>
        
        <div className="flex flex-col gap-8">
          {[
            { id: '01_PRE_PROD', label: 'Code Validation' },
            { id: '02_STRESS', label: 'Chaos Testing' },
            { id: '03_RUNTIME', label: 'Production Monitoring' }
          ].map((node, index) => (
            <div key={node.id} className="flex items-center gap-4">
              <div className={`w-4 h-4 border ${activeNode === index ? 'bg-white border-white' : 'border-zinc-700'}`}></div>
              <span className={`font-mono text-sm ${activeNode === index ? 'text-white' : 'text-zinc-500'}`}>
                {node.id}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Diagnostic Stream (Right) */}
      <div className="flex flex-col">
        {/* Feature Block 1: Code Validation */}
        <div className="lifecycle-section min-h-screen border-b border-zinc-800 flex flex-col p-8 lg:p-16">
          <div className="mb-12">
            <h2 className="text-4xl lg:text-5xl font-medium tracking-tight text-white mb-4">
              Pre-production Proof
            </h2>
            <p className="font-mono text-zinc-400 max-w-2xl">
              Sandbox execution and attack vector simulation before code merges.
            </p>
          </div>
          
          <div className="flex-1 bg-black border border-zinc-800 relative min-h-[400px]">
            <LifecycleValidationAnchor />
          </div>
        </div>

        {/* Feature Block 2: Chaos Testing */}
        <div className="lifecycle-section min-h-screen border-b border-zinc-800 flex flex-col p-8 lg:p-16">
          <div className="mb-12">
            <h2 className="text-4xl lg:text-5xl font-medium tracking-tight text-white mb-4">
              Resilience Proof
            </h2>
            <p className="font-mono text-zinc-400 max-w-2xl">
              Injecting deliberate failures to prove system recovery mechanisms.
            </p>
          </div>
          
          <div className="flex-1 bg-black border border-zinc-800 relative min-h-[400px]">
            <LifecycleChaosAnchor />
          </div>
        </div>

        {/* Feature Block 3: Production Monitoring */}
        <div className="lifecycle-section min-h-screen flex flex-col p-8 lg:p-16">
          <div className="mb-12">
            <h2 className="text-4xl lg:text-5xl font-medium tracking-tight text-white mb-4">
              Runtime Proof
            </h2>
            <p className="font-mono text-zinc-400 max-w-2xl">
              Live telemetry and anomaly detection feeding learnings back to the sandbox.
            </p>
          </div>
          
          <div className="flex-1 bg-black border border-zinc-800 relative min-h-[400px]">
            <LifecycleMonitoringAnchor />
          </div>
        </div>
      </div>
    </section>
  );
}