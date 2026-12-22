'use client';
import { useState } from 'react';
import AdSlot from '@/components/AdSlot';

export default function RooflineCalculatorPage() {
  const [flops, setFlops] = useState(100);
  const [bytes, setBytes] = useState(25);
  const intensity = bytes > 0 ? (flops / bytes).toFixed(2) : 0;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
        Policy: AdSense Enabled (1 Manual Slot Below Controls | Auto Ads OFF)
      </div>
      <h1 className="text-3xl font-bold text-slate-100">Roofline Model & Arithmetic Intensity Calculator</h1>
      
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-lg space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-400">FLOPs Executed</label>
            <input 
              type="number" 
              value={flops} 
              onChange={(e) => setFlops(Number(e.target.value))}
              className="w-full mt-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded text-cyan-400 font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400">DRAM Memory Bytes Transferred</label>
            <input 
              type="number" 
              value={bytes} 
              onChange={(e) => setBytes(Number(e.target.value))}
              className="w-full mt-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded text-cyan-400 font-mono"
            />
          </div>
        </div>
        <div className="p-4 bg-slate-950 border border-slate-800 rounded font-mono">
          <span className="text-slate-400">Arithmetic Intensity:</span> <span className="text-cyan-400 text-xl font-bold">{intensity} FLOP/Byte</span>
          <p className="text-xs text-slate-500 mt-1">
            {Number(intensity) < 10 ? 'Workload is MEMORY BOUND' : 'Workload is COMPUTE BOUND'}
          </p>
        </div>
      </div>

      <AdSlot slotId="1122334455" format="horizontal" />
    </div>
  );
}
