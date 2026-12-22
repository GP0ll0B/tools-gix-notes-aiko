import Link from 'next/link';

export default function GuidesIndex() {
  return (
    <div className="space-y-8">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
        Policy: AdSense Enabled (Auto Ads: Controlled)
      </div>
      <h1 className="text-3xl font-bold text-slate-100">Engineering Reference Guides</h1>
      <div className="space-y-4">
        <Link href="/guides/xla-static-graphs" className="block p-6 bg-slate-900/60 border border-slate-800 rounded-lg hover:border-slate-700 transition">
          <h2 className="text-xl font-semibold text-cyan-400">XLA Static Graphs & Host Orchestration</h2>
          <p className="text-slate-400 text-sm mt-1">Deep-dive notes on static graph compilation, host-to-device transfers, and execution pipelines.</p>
        </Link>
        <Link href="/guides/evaluation-harnesses" className="block p-6 bg-slate-900/60 border border-slate-800 rounded-lg hover:border-slate-700 transition">
          <h2 className="text-xl font-semibold text-cyan-400">LLM Evaluation Harnesses & Regression Testing</h2>
          <p className="text-slate-400 text-sm mt-1">Practical benchmarks, p95 latency tracking, and regression testing suites for production models.</p>
        </Link>
        <Link href="/guides/deterministic-apis" className="block p-6 bg-slate-900/60 border border-slate-800 rounded-lg hover:border-slate-700 transition">
          <h2 className="text-xl font-semibold text-cyan-400">Deterministic API Architecture & Schema Contracts</h2>
          <p className="text-slate-400 text-sm mt-1">Pydantic schemas, retries, exponential backoffs, and deterministic fallback strategies.</p>
        </Link>
      </div>
    </div>
  );
}
