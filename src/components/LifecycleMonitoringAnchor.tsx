"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

export default function LifecycleMonitoringAnchor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.5 });
  const [step, setStep] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setStep(0);
      setScrollOffset(0);
      return;
    }

    let timeout: NodeJS.Timeout;
    let scrollInterval: NodeJS.Timeout;

    const runSequence = () => {
      setStep(0);
      setScrollOffset(0);

      // Start rapid scrolling
      scrollInterval = setInterval(() => {
        setScrollOffset(prev => prev + 24); // 24px per step
      }, 100);

      timeout = setTimeout(() => {
        clearInterval(scrollInterval);
        setStep(1);
      }, 2000);

      timeout = setTimeout(() => setStep(2), 2500);
      timeout = setTimeout(() => setStep(3), 2800);
      timeout = setTimeout(() => setStep(4), 3200);
      timeout = setTimeout(() => setStep(5), 3600);
      timeout = setTimeout(() => setStep(6), 4000);
      timeout = setTimeout(runSequence, 6000);
    };

    runSequence();

    return () => {
      let id = window.setTimeout(function() {}, 0);
      while (id--) {
        window.clearTimeout(id);
      }
      clearInterval(scrollInterval);
    };
  }, [isInView]);

  // Generate dummy logs
  const generateLogs = () => {
    const logs = [];
    for (let i = 0; i < 20; i++) {
      logs.push(`[14:02:11] GET /api/v1/users 200 OK - ${Math.floor(Math.random() * 20 + 5)}ms`);
      logs.push(`[14:02:11] GET /assets/main.css 304 NOT_MODIFIED - ${Math.floor(Math.random() * 5 + 1)}ms`);
      logs.push(`[14:02:12] POST /api/v1/telemetry 201 CREATED - ${Math.floor(Math.random() * 50 + 20)}ms`);
    }
    return logs;
  };

  const backgroundLogs = generateLogs();

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full flex flex-col font-mono text-xs sm:text-sm bg-black overflow-hidden">
      {/* Background Logs (Scrolling) */}
      <div 
        className="absolute inset-0 p-4 flex flex-col gap-1 transition-transform duration-100 ease-linear"
        style={{ transform: `translateY(-${scrollOffset}px)` }}
      >
        {backgroundLogs.map((log, index) => (
          <div 
            key={index} 
            className={`whitespace-nowrap ${
              step >= 1 ? 'opacity-20 text-zinc-600' : 'text-zinc-500'
            }`}
          >
            {log}
          </div>
        ))}
      </div>

      {/* The Anomaly */}
      {step >= 1 && (
        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 px-4 py-2 bg-black/80 backdrop-blur-sm z-10">
          <div className="text-amber-500 whitespace-nowrap">
            [14:02:14] POST /api/v1/auth 401 UNAUTHORIZED // REPEATED_FAILURES
          </div>
        </div>
      )}

      {/* Extraction Pane */}
      {step >= 2 && (
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#18181B] border-t border-zinc-800 z-20 flex flex-col p-4 gap-2">
          {step >= 3 && <div className="text-zinc-400">{`>`} ANOMALY_ISOLATED</div>}
          {step >= 4 && <div className="text-zinc-400">{`>`} EXTRACT_SIGNATURE // IP_SPOOF_PATTERN</div>}
          {step >= 5 && <div className="text-zinc-400">{`>`} UPDATE_SANDBOX_RULES</div>}
          {step >= 6 && <div className="text-emerald-500">[OK] SYNC_COMPLETE: IMMUNITY_ACHIEVED</div>}
        </div>
      )}
    </div>
  );
}