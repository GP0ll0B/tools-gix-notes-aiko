import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const pathname = request.nextUrl.pathname;

  // 1. Protected Origins (Hard origin boundary for telemetry, LTI, and authentication)
  if (
    pathname.startsWith('/console') ||
    pathname.startsWith('/lti') ||
    pathname.startsWith('/mcp')
  ) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    response.headers.set('Content-Security-Policy', "default-src 'self'; script-src 'self'; object-src 'none';");
    response.headers.set('X-AdSense-Policy', 'BLOCKED_PROTECTED_ORIGIN');
    return response;
  }

  // 2. B2B & Compliance Isolation (AdSense script execution strictly disabled)
  if (
    pathname.startsWith('/sprints') ||
    pathname === '/about' ||
    pathname === '/privacy' ||
    pathname === '/terms'
  ) {
    response.headers.set('X-AdSense-Policy', 'DISABLED_B2B_COMPLIANCE');
    return response;
  }

  // 3. AdSense Enabled - Interactive Tools (Manual Slots only, Auto Ads disabled)
  if (pathname.startsWith('/tools')) {
    response.headers.set('X-AdSense-Policy', 'ENABLED_MANUAL_SLOTS_ONLY');
    return response;
  }

  // 4. AdSense Enabled - Articles & Hub (Controlled Auto Ads)
  response.headers.set('X-AdSense-Policy', 'ENABLED_AUTO_ADS_CONTROLLED');
  return response;
}

export const config = {
  matcher: [
    '/console/:path*',
    '/lti/:path*',
    '/mcp/:path*',
    '/sprints/:path*',
    '/about',
    '/privacy',
    '/terms',
    '/tools/:path*',
    '/',
    '/guides/:path*',
  ],
};
