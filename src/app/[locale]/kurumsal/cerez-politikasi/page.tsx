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
  const t = await getTranslations({ locale, namespace: "cookiePolicy" });

  return {
    title: t("title"),
    alternates: localizedAlternates(locale, "/kurumsal/cerez-politikasi"),
    openGraph: { title: t("title") },
  };
}

export default function CookiePolicyPage() {
  const t = useTranslations("cookiePolicy");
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
        <div className="mt-10 space-y-5 text-muted-foreground leading-relaxed" dir="ltr" lang="tr">
          <p>
            Beha Ambalaj Malzemeleri Plastik Ve Geri Dönüşüm Sanayi Ticaret Limited Şirketi olarak,
            kullanıcılarımızın hizmetlerimizden güvenli ve eksiksiz şekilde faydalanmalarını sağlamak amacıyla
            sitemizi kullanan kişilerin gizliliğini korumak için çalışıyoruz.
          </p>
          <p>
            Çoğu web sitesinde olduğu gibi, behaplastik.com web (&ldquo;Site&rdquo;) ile mobil uygulamanın
            (hepsi birlikte &ldquo;Platform&rdquo; olarak anılacaktır) ziyaretçilere kişisel içerik göstermek,
            site içinde analitik faaliyetler gerçekleştirmek ve ziyaretçi kullanım alışkanlıklarını takip
            etmek amacıyla Çerezler kullanılmaktadır.
          </p>
          <p>
            İşbu Çerez Politikası behaplastik.com ve bu siteye bağlı tüm sub domainler Gizlilik Politikasının
            ayrılmaz bir parçasıdır. behaplastik.com bu Çerez Politikasını (&ldquo;Politika&rdquo;) Site&apos;de
            hangi Çerezlerin kullanıldığını ve kullanıcıların bu konudaki tercihlerini nasıl
            yönetebileceğini açıklamak amacıyla hazırlamıştır. behaplastik.com tarafından kişisel
            verilerinizin işlenmesine ilişkin daha detaylı bilgi için behaplastik.com Aydınlatma Metni&apos;ni
            incelemenizi tavsiye ederiz.
          </p>

          <h2 className="pt-4 text-2xl font-semibold text-foreground">Çerez (&ldquo;Cookie&rdquo;) Nedir?</h2>
          <p>
            Çerezler, ziyaret ettiğiniz internet siteleri tarafından tarayıcılar aracılığıyla cihazınıza veya
            ağ sunucusuna depolanan küçük metin dosyalarıdır. Çerezler, ziyaret ettiğiniz web sitesiyle
            ilişkili sunucular tarafından oluşturulurlar. Böylelikle ziyaretçi aynı siteyi ziyaret ettiğinde
            sunucu bunu anlayabilir. Çerezler, ziyaretçilere ilişkin isim, cinsiyet veya adres gibi kişisel
            verileri içermezler. Çerezler konusunda daha detaylı bilgi için www.aboutcookies.org ve
            www.allaboutcookies.org adreslerini ziyaret edebilirsiniz.
          </p>

          <h2 className="pt-4 text-2xl font-semibold text-foreground">Hangi Çerezler Kullanılmaktadır?</h2>
          <p>
            Çerezler, sahipleri, kullanım ömürleri ve kullanım amaçları açısından kategorize edilebilir.
            Aktif olduğu süreye göre, oturum çerezleri ve kalıcı çerezler kullanılmaktadır. Oturum çerezleri
            ziyaretçinin Platformu terk etmesiyle birlikte silinirken, kalıcı çerezler ise kullanım alanına
            bağlı olarak çeşitli sürelerle ziyaretçilerin cihazlarında kalabilmektedir. Kullanım amaçlarına
            göre, Platform&apos;da teknik çerezler, doğrulama çerezleri, kişiselleştirme çerezleri ve analitik
            çerezler kullanılmaktadır.
          </p>

          <h2 className="pt-4 text-2xl font-semibold text-foreground">Neden Çerezler Kullanılmaktadır?</h2>
          <p>Platform&apos;da, Çerezler aşağıdaki amaçlar kapsamında kullanılmaktadır:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              Platform&apos;un çalışması için gerekli temel fonksiyonları gerçekleştirmek. Örneğin,
              behaplastik.com üyelerinin Platform&apos;da farklı sayfaları ziyaret ederken tekrar şifre
              girmelerine gerek kalmaması.
            </li>
            <li>
              Platform&apos;u analiz etmek ve Platform&apos;un performansını arttırmak. Örneğin,
              Platform&apos;un üzerinde çalıştığı farklı sunucuların entegrasyonu, Platform&apos;u ziyaret
              edenlerin sayısının tespit edilmesi ve buna göre performans ayarlarının yapılması ya da
              ziyaretçilerin aradıklarını bulmalarının kolaylaştırılması.
            </li>
            <li>
              Platform&apos;un işlevselliğini arttırmak ve kullanım kolaylığı sağlamak. Örneğin, Platform
              üzerinden üçüncü taraf sosyal medya mecralarına paylaşımda bulunmak, Platform&apos;u ziyaret
              eden ziyaretçinin daha sonraki ziyaretinde kullanıcı adı bilgisinin ya da arama sorgularının
              hatırlanması.
            </li>
            <li>
              Kişiselleştirme, hedefleme ve reklamcılık faaliyeti gerçekleştirmek. Örneğin, ziyaretçilerin
              görüntüledikleri sayfa ve bilgiler üzerinden ziyaretçilerin ilgi alanlarıyla bağlantılı
              bilgiler gösterilmesi.
            </li>
          </ul>

          <h2 className="pt-4 text-2xl font-semibold text-foreground">Kullanılan Çerezler</h2>
          <p>
            <strong className="text-foreground">Doğrulama Çerezleri (AuthenticationCookies):</strong>{" "}
            Ziyaretçiler, şifrelerini kullanarak Web Sitesi&apos;ne giriş yapmaları durumunda, bu tür çerezler
            ile ziyaretçinin Web Site&apos;sinde ziyaret ettiği her bir sayfada site kullanıcısı olduğu
            belirlenerek, kullanıcının her sayfada şifresini yeniden girmesi önlenir.
          </p>
          <p>
            <strong className="text-foreground">Analitik Çerezleri (AnalyticalCookies):</strong> Web
            Site&apos;sini ziyaret edenlerin sayıları, Web Site&apos;nin ziyaret saatleri, Web Site&apos;sinde
            ziyaret edilen sayfaların tespiti ve ziyaretçilerin Web Site&apos;sini nasıl kullandıklarını
            analiz edilmesini sağlayan çerezlerdir.
          </p>

          <h2 className="pt-4 text-2xl font-semibold text-foreground">Çerez Tercihlerinizi Nasıl Yönetebilirsiniz?</h2>
          <p>
            behaplastik.com kullanıcıların kendilerine ait kişisel veriler üzerindeki tercihlerini
            kullanabilmelerini son derece önemsemektedir. Bununla birlikte, Site&apos;nin çalışması için
            zorunlu olan bazı Çerezler konusunda tercih yönetimi mümkün olmamaktadır. Ayrıca bazı Çerezlerin
            kapatılması halinde Site&apos;nin çeşitli fonksiyonlarının çalışmayabileceğini hatırlatmak isteriz.
          </p>
          <p>
            Ziyaretçiler, Platform&apos;u görüntüledikleri tarayıcı ayarlarını değiştirerek çerezlere ilişkin
            tercihlerini kişiselleştirme imkanına sahiptir. Bu konudaki tercihler kullanılan tarayıcıya göre
            değişiklik göstermekle birlikte genel açıklamaya{" "}
            <a href="https://www.aboutcookies.org/" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline underline-offset-2">
              aboutcookies.org
            </a>{" "}
            adresinden ulaşmak mümkündür. Çerezlere ilişkin tercihlerin, ziyaretçinin Platforma erişim
            sağladığı her bir cihaz özelinde ayrı ayrı yapılması gerekecektir.
          </p>
          <p>Çerez kullanılmasını istemediğiniz takdirde, tarayıcı ayarlarınızı değiştirerek çerezlere ilişkin tercihlerinizi kişiselleştirebilirsiniz:</p>
          <ul className="list-disc space-y-1.5 pl-6">
            <li><a href="http://www.adobe.com/tr/privacy/opt-out.html" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline underline-offset-2">Adobe Analytics</a></li>
            <li><a href="https://support.google.com/ads/answer/2662922?hl=tr" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline underline-offset-2">Google Adwords</a></li>
            <li><a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline underline-offset-2">Google Analytics</a></li>
            <li><a href="https://support.google.com/chrome/answer/95647?hl=tr" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline underline-offset-2">Google Chrome</a></li>
            <li><a href="https://support.microsoft.com/tr-tr/help/17442/windows-internet-explorer-delete-manage-cookies" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline underline-offset-2">Internet Explorer</a></li>
            <li><a href="https://support.mozilla.org/tr/kb/Çerez%20Yönetimi" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline underline-offset-2">Mozilla Firefox</a></li>
            <li><a href="http://www.opera.com/help/tutorials/security/privacy/" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline underline-offset-2">Opera</a></li>
            <li><a href="https://support.apple.com/kb/ph19214?locale=tr_TR" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline underline-offset-2">Safari</a></li>
          </ul>
        </div>
      </FadeIn>
    </section>
  );
}
