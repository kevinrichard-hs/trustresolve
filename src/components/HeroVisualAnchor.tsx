"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

export default function HeroVisualAnchor() {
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
      timeout = setTimeout(() => setStep(2), 600);
      timeout = setTimeout(() => setStep(3), 700);
      timeout = setTimeout(() => setStep(4), 1600);
      timeout = setTimeout(() => setStep(5), 2000);
      timeout = setTimeout(() => setStep(6), 2400);
      timeout = setTimeout(() => setStep(7), 2500);
      timeout = setTimeout(() => setStep(8), 2800);
      timeout = setTimeout(() => setStep(9), 3200);
      timeout = setTimeout(runSequence, 6200);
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
    <div ref={containerRef} className="absolute inset-0 w-full h-full flex flex-col font-mono text-xs sm:text-sm">
      {/* Top Pane (Code) */}
      <div className="flex-1 border-b border-zinc-800 bg-[#09090B] flex overflow-hidden">
        {/* Line Numbers */}
        <div className="w-12 border-r border-zinc-800 flex flex-col items-end pr-2 py-4 text-zinc-600 select-none bg-[#09090B]">
          <span>1</span>
          <span>2</span>
          <span>3</span>
          {step >= 7 && <span>4</span>}
          <span>{step >= 7 ? '5' : '4'}</span>
          <span>{step >= 7 ? '6' : '5'}</span>
          <span>{step >= 7 ? '7' : '6'}</span>
        </div>
        {/* Code Content */}
        <div className="flex-1 py-4 overflow-x-auto whitespace-pre">
          <div className="px-4 text-zinc-400">app.post('/api/v1/authenticate', async (req, res) {`=>`} {'{'}</div>
          <div className="px-4 text-zinc-400">  const {'{'} username {'}'} = req.body;</div>
          
          {/* Vulnerable Line */}
          <div className={`px-4 ${
            step >= 4 && step < 6 ? 'bg-red-500 text-black' : 
            step >= 6 ? 'text-zinc-500 line-through' : 'text-zinc-400'
          }`}>
            {'  '}const query = "SELECT * FROM users WHERE user = '" + username + "'";
          </div>

          {/* Fixed Line */}
          {step >= 7 && (
            <div className="px-4 bg-emerald-500 text-black">
              {'  '}const query = "SELECT * FROM users WHERE user = $1", [username];
            </div>
          )}

          <div className="px-4 text-zinc-400">  const result = await db.execute(query);</div>
          <div className="px-4 text-zinc-400">  return res.status(200).send(result);</div>
          <div className="px-4 text-zinc-400">{`});`}</div>
        </div>
      </div>

      {/* Bottom Pane (Terminal Logs) */}
      <div className="flex-1 bg-black p-4 overflow-y-auto flex flex-col gap-1">
        {step >= 1 && <div className="text-zinc-400">{`>`} INIT_SANDBOX_ENV // SEQ_01</div>}
        {step >= 2 && <div className="text-zinc-400">{`>`} RUN_SUITE // AUTH_MODULE</div>}
        {step >= 3 && <div className="text-zinc-400">{`>`} INJECT_PAYLOAD // SQLi_AUTH_BYPASS</div>}
        {step >= 4 && <div className="text-red-500">[!] FATAL_ERR: VULNERABILITY_EXPLOITED</div>}
        {step >= 5 && <div className="text-zinc-400">{`>`} GENERATING_AST_PATCH...</div>}
        {step >= 6 && <div className="text-zinc-400">{`>`} APPLY_PATCH // PARAMETERIZED_QUERY</div>}
        {step >= 8 && <div className="text-zinc-400">{`>`} RE_RUN_SUITE</div>}
        {step >= 9 && <div className="text-emerald-500">[OK] EXECUTION VERIFIED: 0 ERRORS</div>}
        
        {/* Blinking Cursor */}
        <div className="flex items-center h-5">
          {step === 0 && <span className="w-2 h-4 bg-zinc-500 animate-pulse"></span>}
        </div>
      </div>
    </div>
  );
}