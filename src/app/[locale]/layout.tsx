import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Arabic } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Loaded alongside Geist (not swapped in conditionally) because CSS font
// fallback resolves per-glyph within a single font-family stack — see
// --font-sans in globals.css. This lets Arabic text render with proper
// glyphs even on pages/components that mix Latin and Arabic content,
// without any dir-based font-switching logic.
const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-noto-sans-arabic",
  subsets: ["arabic"],
});

// Pre-renders one static page per locale at build time instead of resolving
// the locale on every request, so all 5 languages ship as static HTML.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Per-locale <title>/<meta description> for SEO — each locale gets its own
// translated metadata rather than one hardcoded English pair for every page.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return {
    title: `Beha Plastik — ${t("title")}`,
    description: t("subtitle"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // Guards against a locale segment that isn't in routing.locales (e.g. a
  // stale bookmark after a locale is removed) — renders the 404 page instead
  // of crashing when request.ts falls back to the default locale's messages
  // for an unrecognized URL segment.
  if (!hasLocale(routing.locales, locale)) notFound();

  // Only Arabic is RTL among the 5 supported locales today; add new RTL
  // locales (e.g. Hebrew, Urdu) to this check if they're introduced later.
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansArabic.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
