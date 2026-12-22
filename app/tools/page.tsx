import Link from 'next/link';
import AdSlot from '@/components/AdSlot';

export default function ToolsIndex() {
  return (
    <div className="space-y-8">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
        Policy: AdSense Enabled (1-2 Manual Slots Only | Auto Ads OFF)
      </div>
      <h1 className="text-3xl font-bold text-slate-100">Interactive Browser Utilities</h1>

      {/* Manual Slot 1 */}
      <AdSlot slotId="1234567890" format="horizontal" />

      <div className="grid md:grid-cols-2 gap-6">
        <Link href="/tools/roofline-calculator" className="p-6 bg-slate-900/60 border border-slate-800 rounded-lg hover:border-cyan-500/50 transition">
          <h2 className="text-xl font-bold text-cyan-400">Roofline Calculator</h2>
          <p className="text-slate-400 text-sm mt-2">Calculate arithmetic intensity vs memory bandwidth boundaries for tensor workloads.</p>
        </Link>
        <Link href="/tools/schema-validator" className="p-6 bg-slate-900/60 border border-slate-800 rounded-lg hover:border-cyan-500/50 transition">
          <h2 className="text-xl font-bold text-cyan-400">Schema Contract Validator</h2>
          <p className="text-slate-400 text-sm mt-2">Validate JSON & Pydantic models with client-side structural parsing.</p>
        </Link>
        <Link href="/tools/token-cost-estimator" className="p-6 bg-slate-900/60 border border-slate-800 rounded-lg hover:border-cyan-500/50 transition">
          <h2 className="text-xl font-bold text-cyan-400">Token Budget & Cost Estimator</h2>
          <p className="text-slate-400 text-sm mt-2">Estimate prompt/completion latency and API cost across models.</p>
        </Link>
        <Link href="/tools/eigensolver-sandbox" className="p-6 bg-slate-900/60 border border-slate-800 rounded-lg hover:border-cyan-500/50 transition">
          <h2 className="text-xl font-bold text-cyan-400">Eigensolver Matrix Sandbox</h2>
          <p className="text-slate-400 text-sm mt-2">Interactive 4x4 spectral conditioning and matrix decomposition visualizer.</p>
        </Link>
      </div>

      {/* Manual Slot 2 */}
      <AdSlot slotId="0987654321" format="rectangle" />
    </div>
  );
}
