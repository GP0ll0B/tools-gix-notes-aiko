import AdSlot from '@/components/AdSlot';
export default function SchemaValidatorPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
        Policy: AdSense Enabled (1 Manual Slot | Auto Ads OFF)
      </div>
      <h1 className="text-3xl font-bold text-slate-100">Schema Contract Validator</h1>
      <p className="text-slate-300">Client-side structural parsing for Pydantic and JSON schema contracts.</p>
      <AdSlot slotId="2233445566" format="rectangle" />
    </div>
  );
}
