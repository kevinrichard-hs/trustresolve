import React from 'react';

export default function ArchitectureGrid() {
  return (
    <section className="w-full border-b border-zinc-800">
      {/* Section Header */}
      <div className="p-8 lg:p-16 border-b border-zinc-800">
        <span className="font-mono text-sm text-zinc-500 mb-4 block">{`>`} SYSTEM_ARCHITECTURE</span>
        <h2 className="text-4xl lg:text-5xl font-medium tracking-tight text-white">
          Zero-friction integration.
        </h2>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3">
        {/* Architecture Cell 1 */}
        <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-zinc-800 flex flex-col">
          <span className="font-mono text-sm text-zinc-400 mb-12">[01_REPO]</span>
          
          <div className="flex-1 flex items-center justify-center mb-12">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M32 16V48" stroke="white" strokeWidth="2"/>
              <path d="M32 32C40.8366 32 48 24.8366 48 16" stroke="white" strokeWidth="2"/>
              <circle cx="32" cy="16" r="4" stroke="white" strokeWidth="2"/>
              <circle cx="32" cy="48" r="4" stroke="white" strokeWidth="2"/>
              <circle cx="48" cy="16" r="4" stroke="white" strokeWidth="2"/>
            </svg>
          </div>
          
          <p className="font-mono text-sm text-zinc-400 leading-relaxed">
            GitHub App integration via webhook. 0ms latency overhead on standard commits.
          </p>
        </div>

        {/* Architecture Cell 2 */}
        <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-zinc-800 flex flex-col">
          <span className="font-mono text-sm text-zinc-400 mb-12">[02_PIPELINE]</span>
          
          <div className="flex-1 flex items-center justify-center mb-12">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="16" y="16" width="32" height="32" stroke="white" strokeWidth="2"/>
              <path d="M16 32H48" stroke="white" strokeWidth="2"/>
              <path d="M32 16V48" stroke="white" strokeWidth="2"/>
              <circle cx="32" cy="32" r="8" stroke="white" strokeWidth="2"/>
            </svg>
          </div>
          
          <p className="font-mono text-sm text-zinc-400 leading-relaxed">
            Native CI/CD runners for GitHub Actions, GitLab CI, and Jenkins.
          </p>
        </div>

        {/* Architecture Cell 3 */}
        <div className="p-8 lg:p-12 flex flex-col">
          <span className="font-mono text-sm text-zinc-400 mb-12">[03_CLUSTER]</span>
          
          <div className="flex-1 flex items-center justify-center mb-12">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="32,8 56,20 56,44 32,56 8,44 8,20" stroke="white" strokeWidth="2" fill="none"/>
              <path d="M32 8V32" stroke="white" strokeWidth="2"/>
              <path d="M56 20L32 32" stroke="white" strokeWidth="2"/>
              <path d="M8 20L32 32" stroke="white" strokeWidth="2"/>
            </svg>
          </div>
          
          <p className="font-mono text-sm text-zinc-400 leading-relaxed">
            Lightweight DaemonSet for Kubernetes. eBPF-powered runtime monitoring.
          </p>
        </div>
      </div>
    </section>
  );
}