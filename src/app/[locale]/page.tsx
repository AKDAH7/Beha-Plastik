import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FadeIn } from "@/components/motion/fade-in";

type Stat = { value: string; label: string };
type FeaturedProduct = { name: string; description: string };

export default function HomePage() {
  const hero = useTranslations("hero");
  const about = useTranslations("about");
  const featured = useTranslations("featuredProducts");

  const stats = hero.raw("stats") as Stat[];
  const featuredItems = featured.raw("items") as FeaturedProduct[];

  return (
    <>
      <section className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-24">
        <FadeIn>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            {hero("title")}
          </h1>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {hero("subtitle")}
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <Button size="lg" render={<Link href="/products" />}>
            {hero("cta")}
          </Button>
        </FadeIn>
      </section>

      <section className="border-t bg-muted/30">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-16 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1}>
              <div className="text-center sm:text-start">
                <p className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="border-t bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <FadeIn>
            <h2 className="text-3xl font-semibold tracking-tight">
              {about("title")}
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              {about("body")}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-24">
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">
                {featured("title")}
              </h2>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                {featured("subtitle")}
              </p>
            </div>
            <Link
              href="/products"
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              {featured("viewAll")}
            </Link>
          </div>
        </FadeIn>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((item, i) => (
            <FadeIn key={item.name} delay={i * 0.1}>
              <Card>
                <CardHeader>
                  <CardTitle>{item.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  {item.description}
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
