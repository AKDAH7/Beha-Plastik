import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/motion/fade-in";
import { localizedAlternates } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "workPolicy" });

  return {
    title: t("title"),
    alternates: localizedAlternates(locale, "/kurumsal/calisma-politikasi"),
    openGraph: { title: t("title") },
  };
}

export default function WorkPolicyPage() {
  const t = useTranslations("workPolicy");
  const locale = useLocale();

  return (
    <section className="mx-auto max-w-3xl px-4 py-24">
      <FadeIn>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("title")}</h1>
        {locale !== "tr" && (
          <p className="mt-4 text-sm text-muted-foreground italic">{t("translationNote")}</p>
        )}
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="mt-10 space-y-8" dir="ltr" lang="tr">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">A. İş Etiği Kurallarımız</h2>

            <h3 className="mt-4 text-lg font-medium">Dürüstlük</h3>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Çalışanlarla ve tüm paydaşlarımızla ilişkilerimizde doğruluk ve dürüstlükle hareket ederiz.
            </p>

            <h3 className="mt-4 text-lg font-medium">Gizlilik</h3>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Rekabet açısından dezavantaj yaratabilecek bilgileri, ticari sırları, henüz kamuya açıklanmamış
              mali ve diğer bilgileri, personel özlük haklarına ait bilgileri ve üçüncü şahıslarla akdedilen
              &ldquo;gizlilik anlaşmaları&rdquo; çerçevesindeki bilgileri kapsar. Müşterilerimizin, çalışanlarımızın ve
              çalıştığımız diğer ilgili kişi ve kuruluşların gizliliklerine ve özel bilgilerinin korunmasına
              özen gösteririz.
            </p>

            <h3 className="mt-4 text-lg font-medium">Çıkar Çatışması</h3>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Yolsuzluk ve rüşvete karşı sıfır tolerans gösterilir. Kamu kurumları ve özel sektör ile olan
              işlerinde kolaylaştırıcı ödemelerde bulunulması söz konusu olmaz. Çalışanlarımız görevi nedeniyle
              iş ilişkisinde bulunduğu kişi ve kurumlardan şahsı, ailesi veya yakınları için kişisel çıkar
              sağlamaz. Finansal çıkara dayalı iş aktivitesinde bulunmaz.
            </p>

            <h3 className="mt-4 text-lg font-medium">Sorumluluklarımız</h3>
            <div className="mt-2 space-y-3 text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">Yasal Sorumluluklarımız:</strong> Yurt içi ve yurt dışında
                mevcut tüm faaliyet ve işlemlerimizi Türkiye Cumhuriyeti yasaları ve milletlerarası hukuk
                çerçevesinde yürütürüz. Tüm faaliyet ve işlemlerimizi yürütürken her türlü kamu, kurum ve
                kuruluşu, idari oluşum, sivil toplum örgütü ve siyasi partilere karşı herhangi bir menfaat
                beklentisi olmaksızın eşit mesafede yer alır ve bu sorumluluk bilinci ile yükümlülüklerimizi
                yerine getiririz.
              </p>
              <p>
                <strong className="text-foreground">Müşterilerimize Karşı Sorumluluklarımız:</strong> Müşteri
                memnuniyetine odaklı, ihtiyaç ve taleplerine duyarlı, olabilecek olayları önceden öngörecek
                şekilde çalışırız. Zamanında ve söz verdiğimiz koşullarda hizmet sunar ve müşterilerimizle
                saygılı, adil ve nezaket kuralları çerçevesinde iletişim kurarız.
              </p>
              <p>
                <strong className="text-foreground">Çalışanlarımıza Karşı Sorumluluklarımız:</strong>{" "}
                Çalışanların özlük haklarının tam ve doğru biçimde kullanılmasını sağlarız. Çalışanlara adil
                yaklaşır, güvenli ve sağlıklı bir çalışma ortamı taahhüt ederiz. Çalışanlarımızın bireysel
                gelişimi için gerekli çaba gösteririz. İşe almada, ücrette, işten çıkarmada her türlü
                ayrımcılığı ortadan kaldırır, çocuk işçi çalıştırmayız. Tüm personelin örgütlenme hakkına
                saygı gösteririz.
              </p>
              <p>
                <strong className="text-foreground">Tedarikçilerimize Karşı Sorumluluklarımız:</strong>{" "}
                Yükümlülüklerimizi zamanında yerine getirmek için gerekli özeni gösteririz.
              </p>
              <p>
                <strong className="text-foreground">Rakiplerimize Karşı Sorumluluklarımız:</strong> Yasal ve
                etik olan alanlarda rekabet ederiz.
              </p>
              <p>
                <strong className="text-foreground">Topluma ve Çevreye Karşı Sorumluluklarımız:</strong> Ham
                madde kullanımından teknolojisine, üretim faaliyetlerinden yönetim biçimine kadar her alanda
                çevreye duyarlı olmayı ilke edinmişizdir. Sürdürülebilir kalkınmanın bilincinde olarak
                çevresel sorumluluk anlayışı ile çalışmalarımızı sürdürürüz. Tüm faaliyetlerimizde doğal
                çevreyi korumaya olan bağlılığı ilke edinir kirliliğin önlenmesini sağlarız. Doğal kaynak
                kullanımını kontrol altına alarak israfın ortadan kaldırılmasını ve dolayısıyla verimliliği
                arttırarak, hammadde kullanımının azaltılmasını temin ederiz.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold tracking-tight">B. Çalışanlarımızın Sorumlulukları</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-muted-foreground leading-relaxed">
              <li>Her koşulda yasa ve düzenlemelere uygun hareket etmelidirler.</li>
              <li>Kendisi veya başkaları ile ilgili potansiyel ihlaller konusunda yöneticisine ve insan kaynaklarına danışmalıdırlar.</li>
              <li>
                Kendisinin veya başkalarının olası ihlallerini ivedilikle rapor etmeli; bu konularla
                bildirimlerini isimli veya isimsiz olarak yöneticisine, insan kaynaklarına ve/veya Etik
                Kurul&rsquo;a yazılı veya sözlü olarak iletmelidirler.
              </li>
            </ul>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
