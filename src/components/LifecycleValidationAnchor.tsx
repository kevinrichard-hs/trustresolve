"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

export default function LifecycleValidationAnchor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.5 });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setStep(0);
      return;
    }

    let timeout: NodeJS.Timeout;

    const runSequence = () => {
      setStep(0);
      timeout = setTimeout(() => setStep(1), 500);
      timeout = setTimeout(() => setStep(2), 1000);
      timeout = setTimeout(() => setStep(3), 1500);
      timeout = setTimeout(() => setStep(4), 1600);
      timeout = setTimeout(() => setStep(5), 2100);
      timeout = setTimeout(() => setStep(6), 2300);
      timeout = setTimeout(() => setStep(7), 2400);
      timeout = setTimeout(() => setStep(8), 3000);
      timeout = setTimeout(runSequence, 6000);
    };

    runSequence();

    return () => {
      let id = window.setTimeout(function() {}, 0);
      while (id--) {
        window.clearTimeout(id);
      }
    };
  }, [isInView]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full flex flex-col font-mono text-xs sm:text-sm bg-black">
      {/* Header */}
      <div className="h-12 border-b border-zinc-800 flex items-center px-4 bg-[#09090B]">
        <span className="text-zinc-400">TARGET: PR_#8492 // AUTH_REFACTOR</span>
      </div>

      {/* Ledger Body */}
      <div className="flex-1 relative p-4 overflow-hidden">
        {/* Execution Trace Line */}
        <div className="absolute left-8 top-4 bottom-4 w-px bg-zinc-800">
          <div 
            className="w-full bg-white transition-all duration-100 ease-linear"
            style={{ height: `${step * 12.5}%` }}
          />
        </div>

        {/* Log Entries */}
        <div className="pl-12 flex flex-col gap-4">
          {step >= 1 && (
            <div className="flex gap-4 text-zinc-400">
              <span className="text-zinc-600">[00.012s]</span>
              <span>{`>`} PROVISION_EPHEMERAL_ENV</span>
            </div>
          )}
          {step >= 2 && (
            <div className="flex gap-4 text-zinc-400">
              <span className="text-zinc-600">[00.450s]</span>
              <span>{`>`} DEPLOY_BUILD_ARTIFACT</span>
            </div>
          )}
          {step >= 3 && (
            <div className="flex gap-4 text-zinc-400">
              <span className="text-zinc-600">[01.022s]</span>
              <span>{`>`} EXEC // payload_xss_01.sh</span>
            </div>
          )}
          {step >= 4 && (
            <div className="flex gap-4 text-zinc-400">
              <span className="text-zinc-600">[01.085s]</span>
              <span>[OK] VECTOR_NEUTRALIZED</span>
            </div>
          )}
          {step >= 5 && (
            <div className="flex gap-4 text-zinc-400">
              <span className="text-zinc-600">[01.104s]</span>
              <span>{`>`} EXEC // payload_sqli_04.sh</span>
            </div>
          )}
          {step >= 6 && (
            <div className="flex gap-4 text-amber-500">
              <span className="text-zinc-600">[01.142s]</span>
              <span>[!] EXPLOIT_ATTEMPT_DETECTED</span>
            </div>
          )}
          {step >= 7 && (
            <div className="flex gap-4 text-emerald-500">
              <span className="text-zinc-600">[01.145s]</span>
              <span>[OK] BLOCKED // WAF_RULE_892</span>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="h-16 border-t border-zinc-800 flex flex-col justify-center px-4 bg-[#09090B]">
        {step >= 8 && (
          <div className="flex justify-between items-center">
            <span className="text-zinc-500 truncate max-w-[50%]">HASH: 0x8f9a2b4c...</span>
            <span className="text-emerald-500">MERGE_STATE: VERIFIED</span>
          </div>
        )}
      </div>
    </div>
  );
}