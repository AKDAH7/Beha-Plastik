"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Layers, ShoppingBag, Waves, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/data/products";

// No product photography exists yet — a category-tinted gradient with a
// floating icon medallion keeps the grid visually organized. Drop a real
// photo at /public/products/<id>.jpg and it takes over automatically.
const CATEGORY_STYLES: Record<Product["category"], string> = {
  films: "from-brand-blue/25 via-brand-blue/5 to-transparent",
  bags: "from-brand-ink/20 via-brand-ink/5 to-transparent dark:from-white/15 dark:via-white/5",
  stretch: "from-brand-blue/25 via-brand-blue/5 to-transparent",
};

const CATEGORY_ICONS: Record<Product["category"], LucideIcon> = {
  films: Layers,
  bags: ShoppingBag,
  stretch: Waves,
};

// Show the two most identifying specs (width/thickness) as chips; the rest
// stay in the technical sheet on the product detail experience later.
const HIGHLIGHT_SPEC_KEYS = ["width", "thickness"] as const;

export function ProductCard({ product }: { product: Product }) {
  const t = useTranslations("catalog");
  const Icon = CATEGORY_ICONS[product.category];
  const highlightSpecs = product.specs.filter((spec) =>
    (HIGHLIGHT_SPEC_KEYS as readonly string[]).includes(spec.key)
  );

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [4, -4]), { stiffness: 60, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-4, 4]), { stiffness: 60, damping: 18 });

  return (
    <motion.div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width);
        my.set((e.clientY - rect.top) / rect.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      className="[perspective:1000px]"
    >
      <Card
        interactive
        className="group h-full overflow-hidden border-0 pt-0 shadow-sm ring-1 ring-border transition-shadow duration-500 ease-out hover:shadow-2xl hover:shadow-black/10 dark:hover:shadow-black/40"
      >
        <div
          className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br ${CATEGORY_STYLES[product.category]}`}
        >
          {/* Faint diagonal hatch — an industrial texture cue behind the icon */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, currentColor 0, currentColor 1px, transparent 1px, transparent 14px)",
            }}
          />

          {product.image ? (
            <Image
              src={product.image}
              alt={t(`items.${product.id}.name`)}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          ) : (
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="flex size-16 items-center justify-center rounded-2xl bg-background/70 text-brand-blue shadow-sm ring-1 ring-black/5 backdrop-blur-sm transition-transform duration-700 ease-out group-hover:scale-110 dark:ring-white/10"
            >
              <Icon className="size-7" strokeWidth={1.5} />
            </motion.div>
          )}

          {/* Sheen sweep on hover */}
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />

          <Badge className="absolute top-3 left-3 bg-background/85 text-foreground shadow-sm backdrop-blur-sm">
            {t(`categories.${product.category}`)}
          </Badge>
        </div>

        <CardHeader>
          <CardTitle className="text-base">{t(`items.${product.id}.name`)}</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col text-muted-foreground">
          <p className="line-clamp-3">{t(`items.${product.id}.description`)}</p>

          {highlightSpecs.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {highlightSpecs.map((spec) => (
                <span
                  key={spec.key}
                  className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs font-medium text-foreground"
                >
                  <span className="text-muted-foreground">{t(`specLabels.${spec.key}`)}</span>
                  {spec.value}
                </span>
              ))}
            </div>
          )}

          <div className="mt-4 flex items-center gap-1 pt-4 text-sm font-medium text-brand-blue">
            {t("viewDetails")}
            <ArrowRight className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
