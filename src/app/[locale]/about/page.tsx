import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/motion/fade-in";

export default function AboutPage() {
  const t = useTranslations("about");

  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <FadeIn>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">{t("body")}</p>
      </FadeIn>
    </section>
  );
}
