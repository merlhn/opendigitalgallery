import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalSection, SellerDetails, legalMetadata } from "@/components/legal/LegalPage";
import { LEGAL_LAST_UPDATED, SELLER } from "@/lib/legal";
import { isLocale, localePath, type Locale } from "@/lib/i18n";

const PATH = "/on-bilgilendirme-formu";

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
    "Ön Bilgilendirme Formu",
    "opendigitalgallery siparişlerinden önce tüketiciye sunulan ön bilgilendirme formu.",
  );
}

const linkClass = "underline decoration-text/25 underline-offset-4 hover:decoration-text";

export default async function PreInformationPage({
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
      title="Ön Bilgilendirme Formu"
      lastUpdated={LEGAL_LAST_UPDATED}
    >
      <p className="mt-8">
        Bu form, Mesafeli Sözleşmeler Yönetmeliği uyarınca sipariş vermeden önce
        bilmen gerekenleri özetler. Siparişini onaylamadan önce bu formu ve{" "}
        <Link href={localePath(locale, "/mesafeli-satis-sozlesmesi")} className={linkClass}>
          Mesafeli Satış Sözleşmesi
        </Link>
        &apos;ni okuduğunu kabul etmiş olursun.
      </p>

      <LegalSection title="Satıcı bilgileri">
        <SellerDetails />
      </LegalSection>

      <LegalSection title="Ürünün temel nitelikleri">
        <p>
          Ürünün türü (dijital dosya, baskı, çerçeveli baskı, fotoğraf baskısı
          ya da kişiye özel tasarım), boyutu, çerçeve ve paspartu seçenekleri ve
          adedi ürün sayfasında ve sipariş onayında yer alır.
        </p>
      </LegalSection>

      <LegalSection title="Fiyat ve ödeme">
        <ul>
          <li>Vergiler dahil toplam fiyat sipariş onayında yazılı olarak bildirilir.</li>
          <li>Kargo ve teslimat masrafları varsa ayrıca belirtilir.</li>
          <li>Ödeme yöntemi sipariş onayında bildirilir; site üzerinden ödeme alınmaz.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Teslimat">
        <ul>
          <li>
            Fiziksel ürünler bildirdiğin adrese kargo ile gönderilir. Teslim
            süresi sipariş onayında bildirilir ve 30 günü geçemez.
          </li>
          <li>Dijital ürünler bildirdiğin e-posta adresine gönderilir.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Cayma hakkı">
        <p>
          Fiziksel ürünlerde, ürünü teslim aldığın günden itibaren 14 gün içinde
          gerekçe göstermeden cayma hakkın vardır. Kişisel isteğine göre
          hazırlanan ürünlerde ve elektronik ortamda anında teslim edilen dijital
          dosyalarda cayma hakkı kullanılamaz. Ayrıntılar ve cayma bildiriminin
          nasıl yapılacağı{" "}
          <Link href={localePath(locale, "/iade-ve-cayma")} className={linkClass}>
            İade ve Cayma
          </Link>{" "}
          sayfasındadır.
        </p>
      </LegalSection>

      <LegalSection title="Şikâyet ve başvuru">
        <p>
          Şikâyet ve taleplerini{" "}
          <a href={`mailto:${SELLER.email}`} className={linkClass}>
            {SELLER.email}
          </a>{" "}
          adresine ya da WhatsApp ({SELLER.phone}) üzerinden iletebilirsin.
          Uyuşmazlık hâlinde, Ticaret Bakanlığınca ilan edilen parasal sınırlar
          içinde Tüketici Hakem Heyetlerine, bu sınırların üzerinde Tüketici
          Mahkemelerine başvurabilirsin.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
