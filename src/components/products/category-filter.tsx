"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Grid2x2, Layers, ShoppingBag, Waves, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { PRODUCT_CATEGORIES, type ProductCategoryId } from "@/data/products";

const CATEGORY_ICONS: Record<ProductCategoryId, LucideIcon> = {
  all: Grid2x2,
  films: Layers,
  bags: ShoppingBag,
  stretch: Waves,
};

export function CategoryFilter({
  active,
  onChange,
}: {
  active: ProductCategoryId;
  onChange: (category: ProductCategoryId) => void;
}) {
  const t = useTranslations("catalog");

  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label={t("title")}>
      {PRODUCT_CATEGORIES.map((category) => {
        const Icon = CATEGORY_ICONS[category];
        const isActive = active === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(category)}
            className={cn(
              "relative flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              isActive
                ? "border-transparent text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="category-pill"
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <Icon className="relative z-10 size-3.5" strokeWidth={2} />
            <span className="relative z-10">{t(`categories.${category}`)}</span>
          </button>
        );
      })}
    </div>
  );
}
