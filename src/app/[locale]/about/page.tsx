import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/motion/fade-in";
import { localizedAlternates } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "about" });

  return {
    title: t("title"),
    description: t("body"),
    alternates: localizedAlternates(locale, "/about"),
    openGraph: { title: t("title"), description: t("body") },
  };
}

export default function AboutPage() {
  const t = useTranslations("about");
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <FadeIn>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("title")}</h1>
      </FadeIn>
      <div className="mt-8 max-w-3xl space-y-5">
        {paragraphs.map((paragraph, i) => (
          <FadeIn key={i} delay={i * 0.08}>
            <p className="text-muted-foreground leading-relaxed">{paragraph}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
