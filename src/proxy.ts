import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Runs on every matched request before it reaches a route: detects the
// visitor's preferred locale (Accept-Language header / cookie), redirects
// unprefixed paths (e.g. "/products") to the localized equivalent
// (e.g. "/tr/products"), and persists the choice in a cookie so subsequent
// visits skip the redirect. Named proxy.ts (not middleware.ts) per the
// Next.js 16 "middleware" -> "proxy" file convention rename.
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals, and any request for a file with an
  // extension (images, fonts, etc.) — those should never be locale-prefixed.
  matcher: ['/((?!api|trpc|_next|_vercel|.*\\..*).*)'],
};
