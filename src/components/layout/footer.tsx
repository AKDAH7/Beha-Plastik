import { useTranslations } from "next-intl";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PRODUCTS } from "@/data/products";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/social-icons";

type FooterLink = { href: string; label: string };

const SOCIAL_LINKS = [
  { icon: FacebookIcon, label: "Facebook", href: "https://www.facebook.com/behaplastic" },
  { icon: InstagramIcon, label: "Instagram", href: "https://www.instagram.com/behaplastic/" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://www.linkedin.com/company/beha-plastik/home/" },
] as const;

function FooterColumn({ title, links }: { title: string; links: readonly FooterLink[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold tracking-wide text-foreground">{title}</h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterContact() {
  const t = useTranslations("contact.info");

  const items: { icon: typeof MapPin; value: string; href?: string }[] = [
    { icon: MapPin, value: t("address") },
    { icon: Mail, value: t("email"), href: `mailto:${t("email")}` },
    { icon: Phone, value: t("phone"), href: `tel:${t("phoneHref")}` },
    { icon: Phone, value: t("phone2"), href: `tel:${t("phone2Href")}` },
    { icon: Clock, value: t("hours") },
  ];

  return (
    <ul className="flex flex-col gap-3">
      {items.map(({ icon: Icon, value, href }) => (
        <li key={value} className="flex items-start gap-3">
          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Icon className="size-3.5" />
          </span>
          {href ? (
            <a
              href={href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {value}
            </a>
          ) : (
            <span className="text-sm text-muted-foreground">{value}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const t = useTranslations("nav");
  const tHero = useTranslations("hero");
  const tCatalog = useTranslations("catalog");
  const tFooter = useTranslations("footer");
  const year = new Date().getFullYear();

  const kurumsalLinks: FooterLink[] = [
    { href: "/about", label: t("about") },
    { href: "/kurumsal/misyon-vizyon", label: t("kurumsalItems.missionVision") },
    { href: "/kurumsal/sertifikalar", label: t("kurumsalItems.certificates") },
    { href: "/kurumsal/ihracat-noktalari", label: t("kurumsalItems.exportPoints") },
    { href: "/kurumsal/kalite-cevre-politikalari", label: t("kurumsalItems.qualityEnv") },
    { href: "/kurumsal/calisma-politikasi", label: t("kurumsalItems.workPolicy") },
    { href: "/kurumsal/cerez-politikasi", label: t("kurumsalItems.cookiePolicy") },
    { href: "/kurumsal/kvkk", label: t("kurumsalItems.kvkk") },
  ];

  // Product detail pages don't exist yet — every item links to the shared
  // catalog page, matching how ProductCard's "view details" affordance
  // currently resolves (see product-card.tsx).
  const productLinks: FooterLink[] = PRODUCTS.slice(0, 6).map((product) => ({
    href: "/products",
    label: tCatalog(`items.${product.id}.name`),
  }));

  const mediaLinks: FooterLink[] = [
    { href: "/medya", label: t("media") },
    { href: "/hammadde", label: t("rawMaterial") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <footer className="border-t bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr_1.1fr]">
        <div className="flex flex-col gap-4">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            Beha Plastik
          </Link>
          <p className="max-w-xs text-sm text-muted-foreground">{tHero("subtitle")}</p>
          <div className="flex items-center gap-2 pt-2">
            {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterColumn title={t("kurumsal")} links={kurumsalLinks} />
        <FooterColumn title={t("products")} links={productLinks} />
        <FooterColumn title={t("media")} links={mediaLinks} />

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold tracking-wide text-foreground">
            {t("contact")}
          </h3>
          <FooterContact />
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
          <span>Beha Plastik &copy; {year}</span>
          <span>{tFooter("rights")}</span>
        </div>
      </div>
    </footer>
  );
}
