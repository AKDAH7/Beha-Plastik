import { useTranslations } from "next-intl";

const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.8238708932536!2d35.38857852366213!3d38.69888985839196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x152b056a29707c1f%3A0x98580866836a855a!2sBeha%20Plastik!5e0!3m2!1sar!2str!4v1786090846710!5m2!1sar!2str";

export function ContactMap() {
  const t = useTranslations("contact.map");

  return (
    <div className="overflow-hidden rounded-xl border border-border shadow-sm">
      <iframe
        title={t("title")}
        src={MAP_EMBED_SRC}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        className="aspect-video w-full grayscale-[15%] transition-[filter] duration-300 hover:grayscale-0"
      />
    </div>
  );
}
