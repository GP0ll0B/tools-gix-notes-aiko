import AdSlot from '@/components/AdSlot';
export default function TokenCostEstimatorPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
        Policy: AdSense Enabled (1 Manual Slot | Auto Ads OFF)
      </div>
      <h1 className="text-3xl font-bold text-slate-100">Token Budget & Cost Estimator</h1>
      <p className="text-slate-300">Client-side LLM token counting and budget estimation utility.</p>
      <AdSlot slotId="3344556677" format="rectangle" />
    </div>
  );
}
