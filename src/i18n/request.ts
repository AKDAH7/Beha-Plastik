import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

// Wired into next.config.ts via createNextIntlPlugin — runs once per request
// on the server to resolve which locale's messages to load. We re-validate
// the incoming locale (rather than trusting it blindly) because it can come
// from a stale cookie or a hand-typed URL that no longer matches routing.locales
// after a locale is removed from the registry.
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    // Dynamic import keeps each locale's JSON out of every other locale's
    // server bundle — only the messages actually needed for this request load.
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
