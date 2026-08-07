import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileNav } from "./mobile-nav";
import { NavDropdown } from "./nav-dropdown";

export function Header() {
  const t = useTranslations("nav");

  const kurumsalItems = [
    { href: "/about", label: t("about") },
    { href: "/kurumsal/misyon-vizyon", label: t("kurumsalItems.missionVision") },
    { href: "/kurumsal/sertifikalar", label: t("kurumsalItems.certificates") },
    { href: "/kurumsal/ihracat-noktalari", label: t("kurumsalItems.exportPoints") },
    { href: "/kurumsal/kalite-cevre-politikalari", label: t("kurumsalItems.qualityEnv") },
    { href: "/kurumsal/calisma-politikasi", label: t("kurumsalItems.workPolicy") },
    { href: "/kurumsal/cerez-politikasi", label: t("kurumsalItems.cookiePolicy") },
    { href: "/kurumsal/kvkk", label: t("kurumsalItems.kvkk") },
  ] as const;

  const links = [
    { href: "/", label: t("home") },
    { label: t("kurumsal"), children: kurumsalItems },
    { href: "/products", label: t("products") },
    { href: "/hammadde", label: t("rawMaterial") },
    { href: "/medya", label: t("media") },
    { href: "/contact", label: t("contact") },
  ] as const;

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      {/* max-w container + fluid px keeps the bar readable on ultra-wide
          screens while staying full-bleed on mobile — no fixed pixel width. */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Beha Plastik
        </Link>
        {/* Desktop nav is hidden below md; MobileNav (a Sheet-based drawer)
            takes over navigation on smaller viewports. */}
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {links.map((link) =>
            "children" in link ? (
              <NavDropdown key={link.label} label={link.label} items={link.children} />
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>
        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <MobileNav links={links} />
        </div>
      </div>
    </header>
  );
}
