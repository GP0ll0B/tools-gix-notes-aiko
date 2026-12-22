export default function SprintsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono">
        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
        Route Isolation: AdSense Disabled (Zero Ad Scripts)
      </div>

      <div className="p-8 bg-gradient-to-br from-slate-900 to-slate-950 border border-cyan-500/30 rounded-xl space-y-6">
        <span className="text-cyan-400 font-mono text-sm font-bold uppercase tracking-wider">Commercial B2B Offer</span>
        <h1 className="text-4xl font-extrabold text-slate-100">5-Day Enterprise AI/API Engineering Sprint ($500)</h1>
        <p className="text-slate-300 text-lg">
          Direct engineering intervention to audit your API contracts, optimize LLM inference latency, implement XLA static execution graphs, and establish deterministic regression suites.
        </p>

        <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-300">
          <div className="p-4 bg-slate-950/80 rounded border border-slate-800">
            <h3 className="font-bold text-cyan-400">Day 1-2: Architecture Audit</h3>
            <p className="text-slate-400 text-xs mt-1">Profiling memory bottlenecks, arithmetic intensity, and schema validation overhead.</p>
          </div>
          <div className="p-4 bg-slate-950/80 rounded border border-slate-800">
            <h3 className="font-bold text-cyan-400">Day 3-5: Code Delivery</h3>
            <p className="text-slate-400 text-xs mt-1">Production-ready Next.js/Python scaffolding, deterministic fallbacks, and CI regression harness.</p>
          </div>
        </div>

        <div className="pt-4 flex items-center justify-between border-t border-slate-800">
          <div className="font-mono text-2xl font-bold text-cyan-400">$500 Flat Fee</div>
          <button className="px-6 py-3 bg-cyan-500 text-slate-950 font-bold rounded hover:bg-cyan-400 transition">
            Book Architecture Sprint
          </button>
        </div>
      </div>
    </div>
  );
}
