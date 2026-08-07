import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/motion/fade-in";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactInfo } from "@/components/contact/contact-info";
import { ContactMap } from "@/components/contact/contact-map";
import { localizedAlternates } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "contact" });

  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: localizedAlternates(locale, "/contact"),
    openGraph: { title: t("title"), description: t("subtitle") },
  };
}

export default function ContactPage() {
  const t = useTranslations("contact");

  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <FadeIn>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">{t("subtitle")}</p>
      </FadeIn>

      <div className="mt-12 grid gap-8 lg:grid-cols-5">
        <FadeIn delay={0.1} className="lg:col-span-3">
          <Card>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.2} className="flex flex-col gap-8 lg:col-span-2">
          <Card>
            <CardContent>
              <ContactInfo />
            </CardContent>
          </Card>
          <ContactMap />
        </FadeIn>
      </div>
    </section>
  );
}
