import type { Metadata } from "next";
import { ExternalLink, FileText } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { localizedAlternates } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import { KVKK_DOCUMENTS } from "@/data/kvkk-documents";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "kvkk" });

  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: localizedAlternates(locale, "/kurumsal/kvkk"),
    openGraph: { title: t("title"), description: t("subtitle") },
  };
}

export default function KvkkPage() {
  const t = useTranslations("kvkk");
  const locale = useLocale();

  return (
    <section className="mx-auto max-w-3xl px-4 py-24">
      <FadeIn>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 text-muted-foreground">{t("subtitle")}</p>
        {locale !== "tr" && (
          <p className="mt-2 text-sm text-muted-foreground italic">{t("translationNote")}</p>
        )}
      </FadeIn>
      <div className="mt-10 grid gap-3">
        {KVKK_DOCUMENTS.map((doc, i) => (
          <FadeIn key={doc.id} delay={Math.min(i * 0.05, 0.3)}>
            <a href={doc.href} target="_blank" rel="noopener noreferrer">
              <Card interactive size="sm">
                <CardContent className="flex items-center gap-3">
                  <FileText className="size-5 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span className="flex-1 font-medium text-foreground" lang="tr">{doc.name}</span>
                  <ExternalLink className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                </CardContent>
              </Card>
            </a>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
