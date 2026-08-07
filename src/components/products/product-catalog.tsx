"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { CategoryFilter } from "./category-filter";
import { SearchBar } from "./search-bar";
import { ProductGrid } from "./product-grid";
import { PRODUCTS, type ProductCategoryId } from "@/data/products";

export function ProductCatalog() {
  const t = useTranslations("catalog");
  const [category, setCategory] = useState<ProductCategoryId>("all");
  const [query, setQuery] = useState("");

  // Filters against the translated copy (not raw ids/keys) so search
  // matches whatever the user actually sees in the current locale.
  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (!normalizedQuery) return true;
      const name = t(`items.${product.id}.name`).toLowerCase();
      const description = t(`items.${product.id}.description`).toLowerCase();
      return name.includes(normalizedQuery) || description.includes(normalizedQuery);
    });
  }, [category, query, t]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CategoryFilter active={category} onChange={setCategory} />
        <SearchBar value={query} onChange={setQuery} />
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        {t("resultsCount", { count: filtered.length })}
      </p>

      <div className="mt-6">
        {filtered.length > 0 ? (
          <ProductGrid products={filtered} />
        ) : (
          <p className="py-16 text-center text-muted-foreground">{t("noResults")}</p>
        )}
      </div>
    </div>
  );
}
