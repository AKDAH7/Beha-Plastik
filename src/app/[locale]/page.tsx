import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/motion/fade-in";
import { HeroSection } from "@/components/home/hero-section";
import { ExportPoints } from "@/components/home/export-points";
import { FeaturedProducts } from "@/components/home/featured-products";

export default function HomePage() {
  const about = useTranslations("about");

  return (
    <>
      <HeroSection />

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

      <FeaturedProducts />

      <div className="border-t bg-muted/30">
        <ExportPoints />
      </div>
    </>
  );
}
