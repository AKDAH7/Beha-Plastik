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
  const t = await getTranslations({ locale, namespace: "rawMaterial" });

  return {
    title: t("title"),
    description: t("body"),
    alternates: localizedAlternates(locale, "/hammadde"),
    openGraph: { title: t("title"), description: t("body") },
  };
}

export default function RawMaterialPage() {
  const t = useTranslations("rawMaterial");

  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <FadeIn>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">{t("body")}</p>
      </FadeIn>
    </section>
  );
}
