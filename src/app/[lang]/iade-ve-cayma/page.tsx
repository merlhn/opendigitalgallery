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
    "opendigitalgallery'de iade yok: ürünler siparişinin üzerine üretilir. Kargoda kırılan ya da kaybolan siparişin yenisini nasıl gönderdiğimizi buradan oku.",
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
      <LegalSection title="İade yok">
        <p>
          opendigitalgallery&apos;de iade yoktur. Posterler, çerçeveler ve
          çerçeveli tablolar stokta tutulmaz; her biri seçtiğin görsel, boyut ve
          çerçeveyle, siparişinin üzerine senin için üretilir. Bu yüzden teslim
          edilen ürün geri alınmaz ve ücret iadesi yapılmaz.
        </p>
      </LegalSection>

      <LegalSection title="Cayma hakkı">
        <p>
          Mesafeli Sözleşmeler Yönetmeliği&apos;nin 15. maddesi uyarınca şu
          ürünlerde cayma hakkı kullanılamaz:
        </p>
        <ul>
          <li>
            Senin isteğin ya da kişisel ihtiyaçların doğrultusunda hazırlanan
            ürünler. Sipariş üzerine üretilen poster baskıları, çerçeveler ve
            çerçeveli tablolar, &ldquo;Fotoğraf Baskı&rdquo; ürünleri ve özel
            istekle hazırlanan tasarımlar bu kapsamdadır.
          </li>
          <li>
            Onayınla elektronik ortamda anında teslim edilen dijital dosyalar.
          </li>
        </ul>
        <p>
          Satışını yaptığımız bütün ürünler bu iki gruptan birine girdiği için
          siparişlerde cayma hakkı yoktur.
        </p>
      </LegalSection>

      <LegalSection title="Kargoda hasar ya da kayıp">
        <p>
          Kargoyu teslim alırken paketi kontrol et. Paket hasarlıysa teslim
          almadan kargo görevlisine tutanak tutturmanı öneririz. Ürün kargoda
          kırılır, zarar görür ya da kaybolursa{" "}
          <a href={SELLER.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
            WhatsApp
          </a>{" "}
          ({SELLER.phone}) ya da{" "}
          <a href={`mailto:${SELLER.email}`} className={linkClass}>
            {SELLER.email}
          </a>{" "}
          üzerinden bize bildir; hasarlı ürünün fotoğrafını eklemen yeterli.
          Aynı ürünün yenisini ücretsiz göndeririz. Ürün hatalı ya da
          siparişinden farklı geldiyse de yenisini göndeririz.
        </p>
        <p>
          Ayıplı ürüne ilişkin yasal hakların Mesafeli Satış
          Sözleşmesi&apos;ndedir.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
