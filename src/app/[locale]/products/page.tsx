import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/motion/fade-in";
import { ProductCatalog } from "@/components/products/product-catalog";
import { localizedAlternates } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "catalog" });

  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: localizedAlternates(locale, "/products"),
    openGraph: { title: t("title"), description: t("subtitle") },
  };
}

export default function ProductsPage() {
  const t = useTranslations("catalog");

  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <FadeIn>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">{t("subtitle")}</p>
      </FadeIn>
      <div className="mt-10">
        <ProductCatalog />
      </div>
    </section>
  );
}
