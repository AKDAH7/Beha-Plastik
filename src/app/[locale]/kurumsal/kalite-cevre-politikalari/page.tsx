import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { localizedAlternates } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "qualityEnv" });

  return {
    title: t("title"),
    alternates: localizedAlternates(locale, "/kurumsal/kalite-cevre-politikalari"),
    openGraph: { title: t("title") },
  };
}

export default function QualityEnvPolicyPage() {
  const t = useTranslations("qualityEnv");
  const locale = useLocale();
  const qualityParagraphs = t.raw("qualityParagraphs") as string[];

  return (
    <section className="mx-auto max-w-3xl px-4 py-24">
      <FadeIn>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("title")}</h1>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="mt-10 space-y-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">{t("qualityTitle")}</h2>
            {qualityParagraphs.map((paragraph, i) => (
              <p key={i} className="mt-3 text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="outline">ASTM International</Badge>
              <Badge variant="outline">SGS</Badge>
              <Badge variant="outline">ISO</Badge>
            </div>
          </div>

          <div dir="ltr" lang="tr">
            {locale !== "tr" && (
              <p className="mb-4 text-sm text-muted-foreground italic">{t("translationNote")}</p>
            )}
            <h2 className="text-2xl font-semibold tracking-tight">Çevre Politikamız</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Çevre Politikamız olarak çevreye ve yarınlarımıza duyduğumuz sorumlulukla;
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-muted-foreground leading-relaxed">
              <li>Tüm faaliyetlerin çevresel etkilerini ulusal ve uluslararası mevzuatlara uygun şekilde azaltmayı,</li>
              <li>Temiz ve sürdürülebilir çevre bilinciyle paydaşlarının beklentilerini bilen ve bu beklentileri en üst düzeyde karşılayabilmeyi,</li>
              <li>Çevre kirliliğinin önlenmesi için gereken tüm tedbirleri almayı,</li>
              <li>Doğal kaynakları verimli kullanarak, atıklarımızı minimum seviyeye indirmeyi,</li>
              <li>Eğitimlerle çalışanların çevre sorumluluk bilincini artırmayı,</li>
              <li>Sürekli iyileştirme ve sürdürülebilir bir yaklaşım çerçevesinde</li>
            </ul>
            <p className="mt-3 text-muted-foreground leading-relaxed">taahhüt ederiz.</p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
