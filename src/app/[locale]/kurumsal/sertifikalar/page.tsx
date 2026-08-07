import type { Metadata } from "next";
import { ExternalLink, FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { localizedAlternates } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import { CERTIFICATES } from "@/data/certificates";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "certificates" });

  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: localizedAlternates(locale, "/kurumsal/sertifikalar"),
    openGraph: { title: t("title"), description: t("subtitle") },
  };
}

export default function CertificatesPage() {
  const t = useTranslations("certificates");

  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <FadeIn>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">{t("subtitle")}</p>
      </FadeIn>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATES.map((cert, i) => (
          <FadeIn key={cert.id} delay={Math.min(i * 0.05, 0.3)}>
            <a href={cert.href} target="_blank" rel="noopener noreferrer">
              <Card interactive>
                <CardContent className="flex items-center gap-3">
                  <FileText className="size-5 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span className="flex-1 font-medium text-foreground">{cert.name}</span>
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
