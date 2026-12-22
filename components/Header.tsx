import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-cyan-400 font-mono font-bold text-lg">
          <span className="bg-cyan-500/10 px-2 py-1 rounded border border-cyan-500/30">G|I|X</span>
          <span>tools.gix-notes.example</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-slate-300">
          <Link href="/" className="hover:text-cyan-400 transition">Hub</Link>
          <Link href="/guides" className="hover:text-cyan-400 transition">Guides</Link>
          <Link href="/tools" className="hover:text-cyan-400 transition">Tools</Link>
          <Link href="/sprints" className="bg-cyan-500 text-slate-950 font-semibold px-3 py-1.5 rounded hover:bg-cyan-400 transition">
            $500 B2B Sprint
          </Link>
        </nav>
      </div>
    </header>
  );
}
