import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";

export default function ContactPage() {
  const t = useTranslations("contact");

  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <FadeIn>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("title")}</h1>
        <form className="mt-8 flex max-w-md flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="h-10 rounded-md border bg-transparent px-3 text-sm"
          />
          <textarea
            placeholder="Message"
            rows={4}
            className="rounded-md border bg-transparent px-3 py-2 text-sm"
          />
          <Button type="submit" className="self-start">
            {t("cta")}
          </Button>
        </form>
      </FadeIn>
    </section>
  );
}
