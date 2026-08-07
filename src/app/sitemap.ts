import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/seo";

// Every static route under src/app/[locale]. Add new pages here as they're
// created — there's no automatic route discovery for sitemap.ts.
const PATHS = [
  "/",
  "/about",
  "/products",
  "/contact",
  "/hammadde",
  "/medya",
  "/kurumsal/misyon-vizyon",
  "/kurumsal/sertifikalar",
  "/kurumsal/ihracat-noktalari",
  "/kurumsal/kalite-cevre-politikalari",
  "/kurumsal/calisma-politikasi",
  "/kurumsal/cerez-politikasi",
  "/kurumsal/kvkk",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => {
    const suffix = path === "/" ? "" : path;
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, `${SITE_URL.origin}/${locale}${suffix}`])
    );

    return {
      url: `${SITE_URL.origin}/${routing.defaultLocale}${suffix}`,
      lastModified: new Date(),
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : 0.8,
      alternates: {
        languages: {
          ...languages,
          "x-default": `${SITE_URL.origin}/${routing.defaultLocale}${suffix}`,
        },
      },
    };
  });
}
