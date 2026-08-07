"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Display labels for the switcher — keyed by the locale codes defined in
// routing.ts. Add an entry here whenever a new locale is added there,
// otherwise the <SelectItem> falls back to rendering the raw code.
const LOCALE_LABELS: Record<string, string> = {
  tr: "TR",
  en: "EN",
  ar: "AR",
  es: "ES",
  fr: "FR",
};

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  // usePathname/useRouter come from i18n/navigation (not next/navigation) so
  // the returned path is already locale-stripped, letting us swap locales
  // without manually parsing the URL.
  const pathname = usePathname();

  return (
    <Select
      value={locale}
      onValueChange={(next) => {
        // Base UI's Select can emit null on programmatic clear; guard so we
        // never call router.replace with an invalid locale.
        if (next) router.replace(pathname, { locale: next });
      }}
    >
      {/* min-w instead of a fixed w- so longer codes (or future non-2-letter
          locale tags) don't get clipped; grows fluidly with content. */}
      <SelectTrigger className="min-w-16 w-auto" aria-label="Select language">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {routing.locales.map((loc) => (
          <SelectItem key={loc} value={loc}>
            {LOCALE_LABELS[loc]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
