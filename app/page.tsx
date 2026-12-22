import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="space-y-10">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        Route Group: AdSense Enabled (Auto Ads: Controlled)
      </div>

      <section className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl">
          AdSense Architecture Blueprint for Technical Publishing
        </h1>
        <p className="text-lg text-slate-400 max-w-3xl">
          A high-performance blueprint isolating ad monetization on technical guides and interactive browser utilities while strictly protecting enterprise B2B sprints, privacy compliance, and authentication endpoints.
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-lg space-y-4">
          <h2 className="text-xl font-bold text-cyan-400 font-mono">🛠️ Interactive Utilities (/tools/*)</h2>
          <p className="text-slate-300 text-sm">
            Client-side calculation tools with 1-2 manual ad slots to prevent layout shifts or accidental clicks over buttons.
          </p>
          <ul className="space-y-2 text-sm text-slate-400 font-mono">
            <li>• <Link href="/tools/roofline-calculator" className="text-cyan-400 hover:underline">/tools/roofline-calculator</Link></li>
            <li>• <Link href="/tools/schema-validator" className="text-cyan-400 hover:underline">/tools/schema-validator</Link></li>
            <li>• <Link href="/tools/token-cost-estimator" className="text-cyan-400 hover:underline">/tools/token-cost-estimator</Link></li>
            <li>• <Link href="/tools/eigensolver-sandbox" className="text-cyan-400 hover:underline">/tools/eigensolver-sandbox</Link></li>
          </ul>
        </div>

        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-lg space-y-4">
          <h2 className="text-xl font-bold text-emerald-400 font-mono">📚 Reference Guides (/guides/*)</h2>
          <p className="text-slate-300 text-sm">
            Deep-dive technical articles optimized for search contextual matching with Controlled Auto Ads.
          </p>
          <ul className="space-y-2 text-sm text-slate-400 font-mono">
            <li>• <Link href="/guides/xla-static-graphs" className="text-emerald-400 hover:underline">/guides/xla-static-graphs</Link></li>
            <li>• <Link href="/guides/evaluation-harnesses" className="text-emerald-400 hover:underline">/guides/evaluation-harnesses</Link></li>
            <li>• <Link href="/guides/deterministic-apis" className="text-emerald-400 hover:underline">/guides/deterministic-apis</Link></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
