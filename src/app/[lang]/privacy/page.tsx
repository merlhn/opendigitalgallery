import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalSection, legalMetadata } from "@/components/legal/LegalPage";
import { LEGAL_LAST_UPDATED, SELLER } from "@/lib/legal";
import { isLocale, localePath, type Locale } from "@/lib/i18n";

const PATH = "/privacy";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return legalMetadata(
    locale,
    PATH,
    "Gizlilik Politikası",
    "opendigitalgallery verilerinizi nasıl ele alıyor: görselleriniz tarayıcınızda kalır, site kullanımı anonim olarak ölçülür, sipariş bilgileriniz yalnızca siparişiniz için kullanılır.",
  );
}

const linkClass = "underline decoration-text/25 underline-offset-4 hover:decoration-text";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return (
    <LegalPage
      locale={locale}
      path={PATH}
      eyebrow="Gizlilik Politikası"
      title="Duvarın senin, verin senin."
      lastUpdated={LEGAL_LAST_UPDATED}
    >
      <LegalSection title="Kısa özet">
        <p>
          Duvar tasarlayıcıya ve fotoğraf baskısı editörüne yüklediğin görseller
          tarayıcından çıkmaz. Hesap açmanı istemiyoruz. Sitenin genel kullanımını
          izin verirsen Google Analytics ile anonim olarak ölçüyoruz. Sipariş ya da özel üretim talebi
          için bize WhatsApp veya e-postayla yazdığında paylaştığın bilgileri
          yalnızca o talep için kullanıyoruz.
        </p>
      </LegalSection>

      <LegalSection title="Tarayıcında kalanlar">
        <ul>
          <li>
            Duvar tasarlayıcıya ve &ldquo;Fotoğraf Baskı&rdquo; editörüne
            yüklediğin görseller tarayıcında yerel olarak işlenir. Sunucularımıza
            iletilmez.
          </li>
          <li>
            Üzerinde çalıştığın duvar tasarımı ve birim gibi tercihler
            tarayıcının belleğinde ve yerel depolamasında durur; hiçbir yere
            eşitlenmez.
          </li>
          <li>
            Bir paylaşım bağlantısı oluşturduğunda tasarım bağlantının içine
            kodlanır. Bağlantıyı bir sunucuda saklamayız; bağlantıya sahip olan
            herkes tasarımı görüntüleyebilir.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Site kullanımı">
        <p>
          Sitenin nasıl kullanıldığını genel olarak anlamak için Google Analytics
          4 kullanıyoruz. Sayfa görüntülemeleri, tarayıcı ve cihaz türü, ülke ya
          da bölge düzeyinde yaklaşık konum gibi kimliğini belirlemeyen bilgiler
          toplanır. Google Analytics standart ayarlarıyla sayfada kaydırma ve
          siteden dışarı giden bağlantılara tıklama gibi genel etkileşimleri de
          kaydedebilir. Bunların dışında özel bir ölçüm eklemiyoruz.
        </p>
        <p>
          Verileri reklamverenlere satmaz, kiralamaz ya da paylaşmayız. Üçüncü
          taraf reklam izleyicileri kullanmayız.
        </p>
      </LegalSection>

      <LegalSection title="Sipariş ve talepler">
        <p>
          Site üzerinden ödeme alınmaz. Sipariş vermek, özel üretim talebi göndermek ya
          da fotoğraf baskısı için bize WhatsApp veya e-postayla yazdığında adın,
          telefon numaran, e-posta adresin, teslimat adresin ve gönderdiğin
          görseller gibi bilgileri bizimle kendin paylaşırsın. Bu bilgileri
          yalnızca talebini yanıtlamak, siparişini hazırlamak, teslim etmek ve
          yasal yükümlülüklerimizi yerine getirmek için kullanırız.
        </p>
        <p>
          Hangi verileri hangi amaçla ve hangi hukuki sebeple işlediğimizi,
          kimlerle paylaştığımızı ve haklarını{" "}
          <Link href={localePath(locale, "/kvkk-aydinlatma-metni")} className={linkClass}>
            KVKK Aydınlatma Metni
          </Link>
          &apos;nde ayrıntılı olarak anlatıyoruz.
        </p>
      </LegalSection>

      <LegalSection title="Çerezler">
        <p>
          Bu sitenin yerleştirdiği isteğe bağlı çerezler Google Analytics&apos;ten
          gelir ve yalnızca izin verirsen kullanılır. Siteye ilk girişte
          tercihini sorarız; reddetmen siteyi ve araçları kullanmana engel
          olmaz. Tercihini istediğin zaman sayfanın en altındaki &quot;Gizlilik
          tercihlerin&quot; bağlantısından değiştirebilirsin.
        </p>
      </LegalSection>

      <LegalSection title="Çocuklar">
        <p>
          opendigitalgallery 13 yaş altı çocuklara yönelik değildir. Çocuklardan
          bilerek veri toplamayız.
        </p>
      </LegalSection>

      <LegalSection title="Bu politikadaki değişiklikler">
        <p>
          Verileri ele alma biçimimizi değiştirirsek bu sayfayı günceller ve
          yukarıdaki tarihi yenileriz.
        </p>
      </LegalSection>

      <LegalSection title="İletişim">
        <p>
          Sorularını ve taleplerini{" "}
          <a href={`mailto:${SELLER.email}`} className={linkClass}>
            {SELLER.email}
          </a>{" "}
          adresine ya da{" "}
          <a href={SELLER.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
            WhatsApp
          </a>{" "}
          üzerinden iletebilirsin.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
