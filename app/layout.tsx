import type { Metadata } from 'next';
import './globals.css';
import AdScript from '@/components/AdScript';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'tools.gix-notes.example — Engineering Utilities & Technical Blueprint',
  description: 'AdSense-enabled architecture blueprint for technical publishing, interactive utilities, and engineering guides.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark bg-slate-950 text-slate-100">
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <AdScript publisherId="pub-0000000000000000" />
        <Header />
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
