export default function LtiEndpointPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 p-8 bg-red-950/30 border border-red-500/40 rounded-lg">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-mono">
        🔒 PROTECTED ORIGIN — Zero-Ad Script Boundary | LTI Endpoint
      </div>
      <h1 className="text-2xl font-mono text-red-300">LTI Protocol Bridge</h1>
      <p className="text-xs text-slate-400 font-mono">
        Authentication & canvas protocol origin. Isolated from public crawler scripts.
      </p>
    </div>
  );
}
