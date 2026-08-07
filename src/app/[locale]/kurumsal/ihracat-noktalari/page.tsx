import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ExportPoints } from "@/components/home/export-points";
import { localizedAlternates } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "exportPoints" });

  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: localizedAlternates(locale, "/kurumsal/ihracat-noktalari"),
    openGraph: { title: t("title"), description: t("subtitle") },
  };
}

export default function ExportPointsPage() {
  return <ExportPoints />;
}
