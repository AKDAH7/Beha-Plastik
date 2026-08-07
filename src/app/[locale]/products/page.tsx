import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FadeIn } from "@/components/motion/fade-in";

export default function ProductsPage() {
  const t = useTranslations("products");

  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <FadeIn>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("title")}</h1>
      </FadeIn>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <FadeIn key={i} delay={(i % 3) * 0.1}>
            <Card>
              <CardHeader>
                <CardTitle>Product {i}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Placeholder description for product {i}.
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
