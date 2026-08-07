import { routing, type Locale } from "@/i18n/routing";

// Falls back to a placeholder in local/dev so metadataBase never throws;
// production deploys must set this to the real domain for canonical/OG URLs
// (and sitemap.ts / robots.ts, which import it too) to resolve correctly.
export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.behaplastik.com"
);

// next-intl's routing has no per-locale `pathnames` map (see routing.ts), so
// every locale shares the same path shape: /<locale>[/<path>].
export const OG_LOCALE: Record<Locale, string> = {
  tr: "tr_TR",
  en: "en_US",
  ar: "ar_AR",
  es: "es_ES",
  fr: "fr_FR",
};

/**
 * Builds `alternates.canonical` (self-referencing, per Google's guidance for
 * localized pages) and `alternates.languages` (+ x-default) for a given
 * locale-less pathname, e.g. "/" or "/products". Used by generateMetadata in
 * every localized route so each page cross-links its translations.
 */
export function localizedAlternates(locale: Locale, pathname: string) {
  const suffix = pathname === "/" ? "" : pathname;
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, `/${l}${suffix}`])
  ) as Record<Locale, string>;

  return {
    canonical: `/${locale}${suffix}`,
    languages: {
      ...languages,
      "x-default": `/${routing.defaultLocale}${suffix}`,
    },
  };
}
