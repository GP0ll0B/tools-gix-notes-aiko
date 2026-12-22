export default function XlaGuidePage() {
  return (
    <article className="prose prose-invert max-w-4xl mx-auto space-y-6">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
        Policy: AdSense Enabled (Auto Ads: Controlled)
      </div>
      <h1 className="text-3xl font-extrabold text-slate-100">XLA Static Graphs & Host Orchestration</h1>
      <p className="text-slate-300">
        Static graph compilation with XLA (Accelerated Linear Algebra) optimizes tensor operations by eliminating intermediate host-device synchronizations.
      </p>
    </article>
  );
}
