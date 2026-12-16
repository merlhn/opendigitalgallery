import type { Metadata } from "next";
import LegalPage, { LegalSection, legalMetadata } from "@/components/legal/LegalPage";
import { LEGAL_LAST_UPDATED, SELLER } from "@/lib/legal";
import { isLocale, type Locale } from "@/lib/i18n";

const PATH = "/iade-ve-cayma";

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
    "İade ve Cayma",
    "opendigitalgallery siparişlerinde cayma hakkı, iade koşulları ve hasarlı ürün süreci.",
  );
}

const linkClass = "underline decoration-text/25 underline-offset-4 hover:decoration-text";

export default async function ReturnsPage({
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
      title="İade ve Cayma"
      lastUpdated={LEGAL_LAST_UPDATED}
    >
      <LegalSection title="Cayma hakkı">
        <p>
          Fiziksel ürünlerde, ürünü teslim aldığın günden itibaren 14 gün içinde
          herhangi bir gerekçe göstermeden ve cezai şart ödemeden sözleşmeden
          cayabilirsin.
        </p>
      </LegalSection>

      <LegalSection title="Cayma hakkının kullanılamadığı ürünler">
        <p>Mesafeli Sözleşmeler Yönetmeliği uyarınca şu ürünlerde cayma hakkı kullanılamaz:</p>
        <ul>
          <li>
            Senin isteğin ya da kişisel ihtiyaçların doğrultusunda hazırlanan
            ürünler: &ldquo;Fotoğraf Baskı&rdquo; ürünleri, özel üretim talebiyle
            hazırlanan tasarımlar ve standart seçenekler dışında istediğin
            ölçü, çerçeve ya da paspartuyla üretilen ürünler.
          </li>
          <li>
            Onayınla elektronik ortamda anında teslim edilen dijital dosyalar.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Cayma hakkını nasıl kullanırsın?">
        <ol>
          <li>
            14 günlük süre içinde{" "}
            <a href={SELLER.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
              WhatsApp
            </a>{" "}
            ({SELLER.phone}) ya da{" "}
            <a href={`mailto:${SELLER.email}`} className={linkClass}>
              {SELLER.email}
            </a>{" "}
            üzerinden cayma bildirimini ilet. Bildiriminde adını ve siparişini
            belirtmen yeterli.
          </li>
          <li>
            Bildirimine yanıt olarak iade gönderimi için kullanacağın kargo
            bilgisini iletiriz.
          </li>
          <li>
            Ürünü, bildiriminden itibaren 10 gün içinde, mümkünse orijinal
            ambalajıyla ve hasar görmeyecek şekilde paketleyerek gönder.
          </li>
          <li>
            Cayma bildirimini aldığımız tarihten itibaren 14 gün içinde ödediğin
            tutarı, teslimat masrafları dahil, ödemede kullandığın yöntemle iade
            ederiz.
          </li>
        </ol>
      </LegalSection>

      <LegalSection title="Hasarlı ya da hatalı ürün">
        <p>
          Kargoyu teslim alırken paketi kontrol et. Paket hasarlıysa teslim
          almadan kargo görevlisine tutanak tutturmanı öneririz. Ürün hasarlı,
          hatalı ya da siparişinden farklı geldiyse fotoğrafıyla birlikte en kısa
          sürede bize bildir; ürünü yenisiyle değiştiririz ya da ücretini iade
          ederiz. Yasal haklarına ilişkin ayrıntılar Mesafeli Satış
          Sözleşmesi&apos;ndedir.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
