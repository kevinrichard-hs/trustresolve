"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

export default function LifecycleChaosAnchor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.5 });
  const [step, setStep] = useState(0);
  const [playheadX, setPlayheadX] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setStep(0);
      setPlayheadX(0);
      return;
    }

    let timeout: NodeJS.Timeout;
    let animationFrame: number;
    let startTime: number;

    const animatePlayhead = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      
      // 4000ms total animation time for playhead
      const newX = Math.min((progress / 4000) * 100, 100);
      setPlayheadX(newX);

      if (progress < 4000) {
        animationFrame = requestAnimationFrame(animatePlayhead);
      }
    };

    const runSequence = () => {
      setStep(0);
      setPlayheadX(0);
      startTime = 0;
      animationFrame = requestAnimationFrame(animatePlayhead);

      timeout = setTimeout(() => setStep(1), 1500);
      timeout = setTimeout(() => setStep(2), 1600);
      timeout = setTimeout(() => setStep(3), 2200);
      timeout = setTimeout(() => setStep(4), 2500);
      timeout = setTimeout(runSequence, 6000);
    };

    runSequence();

    return () => {
      let id = window.setTimeout(function() {}, 0);
      while (id--) {
        window.clearTimeout(id);
      }
      cancelAnimationFrame(animationFrame);
    };
  }, [isInView]);

  // Graph points calculation based on playhead
  const getGraphPoints = () => {
    const points = [];
    const width = 100; // percentage
    const height = 100; // percentage
    const baselineY = 80;
    const spikeY = 20;

    // Baseline (0-37.5%)
    points.push(`0,${baselineY}`);
    points.push(`37.5,${baselineY}`);

    // Spike (37.5-40%)
    points.push(`40,${spikeY}`);

    // Recovery (40-62.5%)
    points.push(`62.5,${baselineY}`);

    // Rest of baseline (62.5-100%)
    points.push(`100,${baselineY}`);

    return points.join(' ');
  };

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full flex flex-col font-mono text-xs sm:text-sm bg-black">
      {/* Top Pane (Metrics & Graph) */}
      <div className="flex-1 border-b border-zinc-800 flex flex-col relative overflow-hidden">
        {/* Header */}
        <div className="h-12 border-b border-zinc-800 flex items-center justify-between px-4 bg-[#09090B] z-10">
          <span className="text-zinc-400">{`>`} INIT_CHAOS_TEST // POD_TERMINATION</span>
          <span className={`font-bold ${
            step >= 2 && step < 4 ? 'text-amber-500' : 
            step >= 4 ? 'text-emerald-500' : 'text-zinc-400'
          }`}>
            LATENCY_P99: {
              step >= 2 && step < 4 ? '850ms' : 
              step >= 4 ? '45ms' : '42ms'
            }
          </span>
        </div>

        {/* Graph Area */}
        <div className="flex-1 relative">
          {/* Grid Lines */}
          <div className="absolute inset-0 flex flex-col justify-between py-4 opacity-20">
            <div className="w-full h-px bg-zinc-600"></div>
            <div className="w-full h-px bg-zinc-600"></div>
            <div className="w-full h-px bg-zinc-600"></div>
            <div className="w-full h-px bg-zinc-600"></div>
          </div>

          {/* SVG Graph */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            {/* Clip path to only show graph up to playhead */}
            <clipPath id="playhead-clip">
              <rect x="0" y="0" width={playheadX} height="100" />
            </clipPath>

            <g clipPath="url(#playhead-clip)">
              {/* Baseline Segment */}
              <polyline 
                points="0,80 37.5,80" 
                fill="none" 
                stroke="#A1A1AA" 
                strokeWidth="1" 
                vectorEffect="non-scaling-stroke"
              />
              
              {/* Spike Segment */}
              <polyline 
                points="37.5,80 40,20" 
                fill="none" 
                stroke="#F59E0B" 
                strokeWidth="1" 
                vectorEffect="non-scaling-stroke"
              />

              {/* Recovery Segment */}
              <polyline 
                points="40,20 62.5,80" 
                fill="none" 
                stroke="#10B981" 
                strokeWidth="1" 
                vectorEffect="non-scaling-stroke"
              />

              {/* Final Baseline Segment */}
              <polyline 
                points="62.5,80 100,80" 
                fill="none" 
                stroke="#10B981" 
                strokeWidth="1" 
                vectorEffect="non-scaling-stroke"
              />
            </g>
          </svg>

          {/* Playhead Line */}
          <div 
            className="absolute top-0 bottom-0 w-px bg-white z-20"
            style={{ left: `${playheadX}%` }}
          />
        </div>
      </div>

      {/* Bottom Pane (Logs) */}
      <div className="h-48 bg-[#09090B] p-4 flex flex-col gap-2 overflow-hidden">
        {step >= 1 && <div className="text-zinc-400">[SYS] KILL_NODE_us-east-1a</div>}
        {step >= 2 && <div className="text-amber-500">[WARN] TRAFFIC_SPIKE_DETECTED</div>}
        {step >= 3 && <div className="text-zinc-400">[SYS] AUTO_SCALE_TRIGGERED</div>}
        {step >= 4 && <div className="text-emerald-500">[OK] SYSTEM_STABILIZED</div>}
      </div>
    </div>
  );
}