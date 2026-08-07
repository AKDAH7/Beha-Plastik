import { useTranslations } from "next-intl";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function ContactInfo() {
  const t = useTranslations("contact.info");

  const items: {
    icon: typeof MapPin;
    label: string;
    value: string;
    href?: string;
    secondaryValue?: string;
    secondaryHref?: string;
  }[] = [
    { icon: MapPin, label: t("addressLabel"), value: t("address") },
    { icon: Mail, label: t("emailLabel"), value: t("email"), href: `mailto:${t("email")}` },
    {
      icon: Phone,
      label: t("phoneLabel"),
      value: t("phone"),
      href: `tel:${t("phoneHref")}`,
      secondaryValue: t("phone2"),
      secondaryHref: `tel:${t("phone2Href")}`,
    },
    { icon: Clock, label: t("hoursLabel"), value: t("hours") },
  ];

  return (
    <dl className="flex flex-col gap-6">
      {items.map(({ icon: Icon, label, value, href, secondaryValue, secondaryHref }) => (
        <div key={label} className="group flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary ring-1 ring-primary/15 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="size-5" />
          </span>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 flex flex-col text-sm font-medium text-foreground">
              {href ? (
                <a href={href} className="transition-colors hover:text-primary">
                  {value}
                </a>
              ) : (
                value
              )}
              {secondaryValue ? (
                <a href={secondaryHref} className="transition-colors hover:text-primary">
                  {secondaryValue}
                </a>
              ) : null}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
