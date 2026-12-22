import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400 text-sm py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p>© {new Date().getFullYear()} tools.gix-notes.example — Technical Publishing & Engineering Tools</p>
          <p className="text-xs text-slate-500 mt-1">Gazi Pollob Hussain • Architecture & Systems Engineering</p>
        </div>
        <div className="flex gap-6 text-slate-400">
          <Link href="/about" className="hover:text-slate-200">About</Link>
          <Link href="/privacy" className="hover:text-slate-200">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-slate-200">Terms of Use</Link>
          <Link href="/sprints" className="hover:text-cyan-400">B2B Sprints</Link>
        </div>
      </div>
    </footer>
  );
}
