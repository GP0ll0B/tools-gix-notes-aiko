export default function ConsolePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 p-8 bg-red-950/30 border border-red-500/40 rounded-lg">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-mono">
        🔒 PROTECTED ORIGIN — Zero-Ad Script Boundary | X-Robots-Tag: noindex
      </div>
      <h1 className="text-2xl font-mono text-red-300">Protected Telemetry & Admin Console</h1>
      <p className="text-xs text-slate-400 font-mono">
        Hard origin boundary. AdSense scripts are strictly prohibited and isolated by Next.js Edge Middleware and CSP headers.
      </p>
    </div>
  );
}
