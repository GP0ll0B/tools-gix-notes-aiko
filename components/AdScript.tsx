'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';

interface AdScriptProps {
  publisherId?: string;
}

export default function AdScript({ publisherId = 'pub-0000000000000000' }: AdScriptProps) {
  const pathname = usePathname();

  // 1. HARD ISOLATION BOUNDARY: B2B, Compliance, & Protected Origins (Zero Ad Script)
  const isAdScriptBlocked =
    pathname.startsWith('/sprints') ||
    pathname === '/about' ||
    pathname === '/privacy' ||
    pathname === '/terms' ||
    pathname.startsWith('/console') ||
    pathname.startsWith('/lti') ||
    pathname.startsWith('/mcp');

  if (isAdScriptBlocked) {
    return null;
  }

  // 2. INTERACTIVE TOOLS: Manual Slots Only (Explicitly disable Auto Ads)
  const isToolRoute = pathname.startsWith('/tools');

  return (
    <>
      {isToolRoute && (
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.adsbygoogle = window.adsbygoogle || [];
              window.adsbygoogle.push({
                google_ad_client: "${publisherId}",
                enable_page_level_ads: false
              });
            `,
          }}
        />
      )}
      <Script
        id="adsense-loader"
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
    </>
  );
}
