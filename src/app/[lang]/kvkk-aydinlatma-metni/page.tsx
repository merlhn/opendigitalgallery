import type { Metadata } from "next";
import LegalPage, { LegalSection, SellerDetails, legalMetadata } from "@/components/legal/LegalPage";
import { LEGAL_LAST_UPDATED, SELLER } from "@/lib/legal";
import { isLocale, type Locale } from "@/lib/i18n";

const PATH = "/kvkk-aydinlatma-metni";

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
    "KVKK Aydınlatma Metni",
    "6698 sayılı KVKK kapsamında opendigitalgallery aydınlatma metni: işlenen kişisel veriler, işleme amaçları, aktarım, saklama süresi ve başvuru hakların.",
  );
}

const linkClass = "underline decoration-text/25 underline-offset-4 hover:decoration-text";

export default async function KvkkPage({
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
      eyebrow="Yasal"
      title="KVKK Aydınlatma Metni"
      lastUpdated={LEGAL_LAST_UPDATED}
    >
      <p className="mt-8">
        Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu&apos;nun
        (&ldquo;KVKK&rdquo;) 10. maddesi uyarınca, kişisel verilerinin nasıl
        işlendiği hakkında seni bilgilendirmek için hazırlanmıştır.
      </p>

      <LegalSection title="Veri sorumlusu">
        <SellerDetails />
      </LegalSection>

      <LegalSection title="İşlenen kişisel veriler">
        <ul>
          <li><strong className="font-medium">Kimlik:</strong> ad, soyad.</li>
          <li><strong className="font-medium">İletişim:</strong> telefon numarası, e-posta adresi, teslimat adresi.</li>
          <li><strong className="font-medium">Müşteri işlem:</strong> sipariş ve talep içeriği, yazışmalar.</li>
          <li><strong className="font-medium">Görsel:</strong> baskı ya da tasarım için gönderdiğin fotoğraf ve görseller.</li>
          <li><strong className="font-medium">Finans:</strong> ödeme ve iade işlemleri için gereken bilgiler.</li>
          <li>
            <strong className="font-medium">Site kullanımı:</strong> Google
            Analytics çerezleri aracılığıyla toplanan, kimliğini doğrudan
            belirlemeyen sayfa görüntüleme ve cihaz bilgileri.
          </li>
        </ul>
        <p>
          Duvar tasarlayıcıya ve fotoğraf baskısı editörüne yüklediğin görseller
          tarayıcında işlenir; bunları sen bize göndermedikçe bize ulaşmaz.
        </p>
      </LegalSection>

      <LegalSection title="Toplama yöntemi">
        <p>
          Kişisel verilerini, bize WhatsApp ya da e-postayla yazdığında ve
          sitedeki formlar aracılığıyla oluşturduğun mesajları gönderdiğinde
          kendin paylaşırsın. Site kullanım verileri çerezler aracılığıyla
          otomatik olarak toplanır.
        </p>
      </LegalSection>

      <LegalSection title="İşleme amaçları ve hukuki sebepler">
        <ul>
          <li>
            Talebini yanıtlamak, siparişini hazırlamak, teslim etmek ve satış
            sonrası destek vermek: sözleşmenin kurulması ve ifası (KVKK m.
            5/2-c).
          </li>
          <li>
            Fatura, muhasebe ve tüketici mevzuatından doğan yükümlülükleri
            yerine getirmek: hukuki yükümlülük (KVKK m. 5/2-ç).
          </li>
          <li>
            Olası uyuşmazlıklarda hakların tesisi ve korunması: KVKK m. 5/2-e.
          </li>
          <li>
            Sitenin nasıl kullanıldığını genel olarak anlamak ve geliştirmek:
            meşru menfaat (KVKK m. 5/2-f).
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Aktarım">
        <p>
          Kişisel verilerin yalnızca yukarıdaki amaçlar için gerekli olduğu
          ölçüde şu taraflarla paylaşılabilir:
        </p>
        <ul>
          <li>siparişini teslim eden kargo şirketleri;</li>
          <li>baskı ve çerçeve üretiminde çalıştığımız tedarikçiler;</li>
          <li>muhasebe ve mali müşavirlik hizmeti aldığımız kişiler;</li>
          <li>yasal olarak yetkili kamu kurum ve kuruluşları.</li>
        </ul>
        <p>
          Yazışmalar için kullandığımız WhatsApp (Meta) ve e-posta hizmetleri ile
          site kullanımını ölçen Google Analytics (Google) sunucuları yurt
          dışında bulunabilir. Bu hizmetler aracılığıyla yapılan aktarımlar KVKK
          m. 9&apos;da öngörülen şartlara uygun olarak gerçekleştirilir.
        </p>
      </LegalSection>

      <LegalSection title="Saklama süresi">
        <p>
          Kişisel verilerin, işleme amacının gerektirdiği süre ve ilgili
          mevzuatta öngörülen saklama süreleri boyunca saklanır; bu sürelerin
          sonunda silinir, yok edilir ya da anonim hâle getirilir.
        </p>
      </LegalSection>

      <LegalSection title="Hakların">
        <p>KVKK m. 11 uyarınca şu haklara sahipsin:</p>
        <ul>
          <li>kişisel verilerinin işlenip işlenmediğini öğrenme;</li>
          <li>işlenmişse buna ilişkin bilgi talep etme;</li>
          <li>işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme;</li>
          <li>yurt içinde ya da yurt dışında aktarıldığı üçüncü kişileri bilme;</li>
          <li>eksik ya da yanlış işlenmişse düzeltilmesini isteme;</li>
          <li>KVKK m. 7 kapsamında silinmesini ya da yok edilmesini isteme;</li>
          <li>düzeltme, silme ya da yok etme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini isteme;</li>
          <li>münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhine bir sonuç çıkmasına itiraz etme;</li>
          <li>kanuna aykırı işlenmesi sebebiyle zarara uğramışsan zararın giderilmesini talep etme.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Başvuru">
        <p>
          Haklarına ilişkin taleplerini{" "}
          <a href={`mailto:${SELLER.email}`} className={linkClass}>
            {SELLER.email}
          </a>{" "}
          adresine iletebilirsin. Başvurunu, niteliğine göre en kısa sürede ve
          en geç 30 gün içinde ücretsiz olarak sonuçlandırırız.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
