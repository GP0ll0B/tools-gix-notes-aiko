'use client';

import { useEffect } from 'react';

interface AdSlotProps {
  slotId: string;
  format?: 'auto' | 'rectangle' | 'horizontal';
  responsive?: boolean;
  className?: string;
}

export default function AdSlot({
  slotId,
  format = 'auto',
  responsive = true,
  className = 'my-6 flex justify-center items-center overflow-hidden min-h-[90px] bg-slate-900/40 rounded border border-slate-800/80 p-2',
}: AdSlotProps) {
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error('AdSense execution error:', err);
    }
  }, []);

  return (
    <div className={className} data-ad-slot-container>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '100%' }}
        data-ad-client="pub-0000000000000000"
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </div>
  );
}
