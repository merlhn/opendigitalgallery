import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalSection, SellerDetails, legalMetadata } from "@/components/legal/LegalPage";
import { LEGAL_LAST_UPDATED } from "@/lib/legal";
import { isLocale, localePath, type Locale } from "@/lib/i18n";

const PATH = "/mesafeli-satis-sozlesmesi";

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
    "Mesafeli Satış Sözleşmesi",
    "opendigitalgallery üzerinden WhatsApp veya e-postayla verilen siparişlere uygulanan mesafeli satış sözleşmesi.",
  );
}

const linkClass = "underline decoration-text/25 underline-offset-4 hover:decoration-text";

export default async function DistanceSalesPage({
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
      title="Mesafeli Satış Sözleşmesi"
      lastUpdated={LEGAL_LAST_UPDATED}
    >
      <LegalSection title="1. Taraflar">
        <p>
          <strong className="font-medium">Satıcı:</strong>
        </p>
        <SellerDetails />
        <p>
          <strong className="font-medium">Alıcı:</strong> Siparişi WhatsApp ya da
          e-posta üzerinden veren ve sipariş sırasında adını, iletişim
          bilgilerini ve teslimat adresini bildiren kişidir. Alıcının bilgileri
          sipariş yazışmasında yer alan bilgilerdir.
        </p>
      </LegalSection>

      <LegalSection title="2. Sözleşmenin konusu">
        <p>
          Bu sözleşmenin konusu, Alıcının opendigitalgallery.com sitesinde
          incelediği ve Satıcıya WhatsApp ya da e-posta üzerinden sipariş ettiği
          ürünün satışı ve teslimidir. Tarafların hak ve yükümlülükleri 6502
          sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler
          Yönetmeliği hükümlerine göre belirlenir.
        </p>
      </LegalSection>

      <LegalSection title="3. Sözleşmenin kurulması">
        <p>
          Site üzerinden ödeme alınmaz. Alıcı siparişini WhatsApp ya da e-posta
          ile iletir. Satıcı; ürünü, temel niteliklerini, vergiler dahil toplam
          fiyatı, ödeme yöntemini ve teslim süresini
          Alıcıya yazılı olarak bildirir. Alıcı{" "}
          <Link href={localePath(locale, "/on-bilgilendirme-formu")} className={linkClass}>
            Ön Bilgilendirme Formu
          </Link>
          &apos;nu ve bu sözleşmeyi okuduğunu onaylayıp ödemeyi yaptığında
          sözleşme kurulmuş olur.
        </p>
      </LegalSection>

      <LegalSection title="4. Ürün ve fiyat">
        <p>
          Ürünün türü (dijital dosya, baskı, çerçeveli baskı, fotoğraf baskısı
          ya da kişiye özel tasarım), boyutu, çerçeve ve paspartu seçenekleri,
          adedi ve vergiler dahil toplam fiyatı sipariş onayında belirtilir.
          Sipariş onayında bildirilen fiyat, onay tarihinden sonra Alıcı
          aleyhine değiştirilemez.
        </p>
      </LegalSection>

      <LegalSection title="5. Teslimat">
        <ul>
          <li>
            Fiziksel ürünler Alıcının bildirdiği teslimat adresine kargo ile
            gönderilir. Teslim süresi sipariş onayında bildirilir ve her
            durumda sözleşmenin kurulmasından itibaren 30 günü geçemez.
          </li>
          <li>
            Dijital ürünler Alıcının bildirdiği e-posta adresine elektronik
            olarak gönderilir.
          </li>
          <li>
            Kargo ücretsizdir; Alıcıdan kargo ya da teslimat bedeli alınmaz.
          </li>
          <li>
            Alıcı, kargoyu teslim alırken paketi kontrol etmeli; hasarlı
            paketleri teslim almadan kargo görevlisine tutanak tutturmalı ve
            durumu en kısa sürede Satıcıya bildirmelidir.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Cayma hakkı ve iade">
        <p>
          Sözleşme konusu fiziksel ürünler stokta tutulmaz; Alıcının seçtiği
          görsel, boyut ve çerçeveyle, sipariş üzerine Alıcı için üretilir.
          Mesafeli Sözleşmeler Yönetmeliği&apos;nin 15. maddesi uyarınca
          Alıcının istekleri ya da kişisel ihtiyaçları doğrultusunda hazırlanan
          ürünlerde ve elektronik ortamda anında ifa edilen dijital içeriklerde
          cayma hakkı kullanılamaz. Bu nedenle Alıcının bu sözleşmede cayma
          hakkı yoktur; teslim edilen ürün iade alınmaz ve bedel iadesi
          yapılmaz.
        </p>
        <p>
          Kargoda kırılan, zarar gören ya da kaybolan ürünün yenisi Satıcı
          tarafından ücretsiz gönderilir. Uygulamanın ayrıntıları{" "}
          <Link href={localePath(locale, "/iade-ve-cayma")} className={linkClass}>
            İade ve Cayma
          </Link>{" "}
          sayfasında açıklanmıştır.
        </p>
      </LegalSection>

      <LegalSection title="7. Ayıplı ürün">
        <p>
          Teslim edilen ürün ayıplıysa Alıcı, 6502 sayılı Kanun&apos;un 11.
          maddesi uyarınca sözleşmeden dönme, bedelden indirim isteme, ücretsiz
          onarım ya da ayıpsız misli ile değişim haklarından birini kullanabilir.
          Bu durumda Alıcı, ürünün fotoğrafıyla birlikte Satıcıya başvurur.
        </p>
      </LegalSection>

      <LegalSection title="8. Kişisel veriler">
        <p>
          Alıcının paylaştığı kişisel veriler{" "}
          <Link href={localePath(locale, "/kvkk-aydinlatma-metni")} className={linkClass}>
            KVKK Aydınlatma Metni
          </Link>
          &apos;ne uygun olarak işlenir.
        </p>
      </LegalSection>

      <LegalSection title="9. Uyuşmazlıkların çözümü">
        <p>
          Bu sözleşmeden doğan uyuşmazlıklarda, Ticaret Bakanlığınca her yıl
          ilan edilen parasal sınırlar içinde Alıcının yerleşim yerindeki ya da
          tüketici işleminin yapıldığı yerdeki Tüketici Hakem Heyetleri, bu
          sınırların üzerindeki uyuşmazlıklarda Tüketici Mahkemeleri yetkilidir.
        </p>
      </LegalSection>

      <LegalSection title="10. Yürürlük">
        <p>
          Bu sözleşme, Alıcının siparişi onaylayıp ödemeyi yaptığı tarihte
          yürürlüğe girer. Sözleşmenin ve sipariş onayının bir kopyası Alıcıya
          WhatsApp ya da e-posta yoluyla iletilir.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
