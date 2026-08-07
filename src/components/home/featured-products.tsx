"use client";

import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/motion/fade-in";
import { ProductGrid } from "@/components/products/product-grid";
import { Link } from "@/i18n/navigation";
import { PRODUCTS } from "@/data/products";
import { ArrowRight } from "lucide-react";

// One representative product per category, in display order, keeps the
// homepage teaser honest with the real catalog instead of separately
// maintained copy — no risk of the two drifting out of sync.
const FEATURED_IDS = ["shrink-films", "perforated-bags", "stretch-super"];
const featuredProducts = FEATURED_IDS.map((id) =>
  PRODUCTS.find((product) => product.id === id)!
);

export function FeaturedProducts() {
  const t = useTranslations("featuredProducts");

  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <FadeIn>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">{t("title")}</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">{t("subtitle")}</p>
          </div>
          <Link
            href="/products"
            className="group inline-flex items-center gap-1 text-sm font-medium text-brand-blue hover:text-brand-blue/80"
          >
            {t("viewAll")}
            <ArrowRight className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
          </Link>
        </div>
      </FadeIn>
      <div className="mt-10">
        <ProductGrid products={featuredProducts} />
      </div>
    </section>
  );
}
