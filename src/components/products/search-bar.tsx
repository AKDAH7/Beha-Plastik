"use client";

import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";

export function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const t = useTranslations("catalog");

  return (
    <div className="relative w-full sm:max-w-xs">
      {/* Logical `start-*`/`ps-*` (not `left-*`/`pl-*`) so the icon and
          padding mirror correctly under the app's RTL Arabic layout. */}
      <Search className="pointer-events-none absolute top-1/2 start-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t("searchPlaceholder")}
        aria-label={t("searchAriaLabel")}
        className="ps-8"
      />
    </div>
  );
}
