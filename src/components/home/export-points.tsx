import * as Flags from "country-flag-icons/react/3x2";
import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { EXPORT_COUNTRY_CODES } from "@/data/export-points";

// Keyed by ISO 3166-1 alpha-2 code, e.g. Flags.US — real SVG flag artwork
// instead of emoji, which render inconsistently (or as plain letters)
// depending on OS/font support.
const FlagIcons = Flags as unknown as Record<
  (typeof EXPORT_COUNTRY_CODES)[number],
  React.ComponentType<React.SVGProps<SVGSVGElement>>
>;

export function ExportPoints() {
  const t = useTranslations("exportPoints");

  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <FadeIn>
        <h2 className="text-3xl font-semibold tracking-tight">{t("title")}</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">{t("subtitle")}</p>
      </FadeIn>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {EXPORT_COUNTRY_CODES.map((code, i) => {
          const Flag = FlagIcons[code];
          return (
            <FadeIn key={code} delay={Math.min(i * 0.02, 0.4)}>
              <Card size="sm" interactive className="items-center text-center">
                <CardContent className="flex flex-col items-center gap-2 px-3">
                  <Flag className="h-8 w-auto shrink-0 rounded-sm ring-1 ring-foreground/10" aria-hidden="true" />
                  <span className="text-xs font-medium text-foreground">
                    {t(`countries.${code}`)}
                  </span>
                </CardContent>
              </Card>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
