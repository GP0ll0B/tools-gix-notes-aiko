import AdSlot from '@/components/AdSlot';
export default function EigensolverSandboxPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
        Policy: AdSense Enabled (1 Manual Slot | Auto Ads OFF)
      </div>
      <h1 className="text-3xl font-bold text-slate-100">Eigensolver Matrix Sandbox</h1>
      <p className="text-slate-300">Spectral conditioning and 4x4 matrix visualizer.</p>
      <AdSlot slotId="4455667788" format="rectangle" />
    </div>
  );
}
