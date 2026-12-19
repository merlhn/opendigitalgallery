import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalSection } from "@/components/legal/LegalPage";
import { LEGAL_LAST_UPDATED, SELLER } from "@/lib/legal";
import { isLocale, localePath, type Locale } from "@/lib/i18n";

const PATH = "/terms";

const CONTENT: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    whatTitle: string;
    whatBody: React.ReactNode;
    contentTitle: string;
    contentBody1: React.ReactNode;
    contentBody2: React.ReactNode;
    useTitle: string;
    useIntro: string;
    useItems: React.ReactNode[];
    warrantyTitle: string;
    warrantyBody: React.ReactNode;
    liabilityTitle: string;
    liabilityBody: React.ReactNode;
    changesToolTitle: string;
    changesToolBody: React.ReactNode;
    changesTermsTitle: string;
    changesTermsBody: React.ReactNode;
    contactTitle: string;
    contactBefore: string;
    contactAfter: string;
  }
> = {
  tr: {
    metaTitle: "Kullanım Koşulları",
    metaDescription:
      "opendigitalgallery duvar tasarlayıcısının kullanım koşulları: araç ücretsizdir, hesap gerektirmez ve olduğu gibi sunulur. İçerik ve sorumluluk kuralları.",
    eyebrow: "Kullanım Koşulları",
    h1: "Ücretsiz bir araç için yalın kurallar.",
    whatTitle: "Bu nedir",
    whatBody: (
      <p>
        opendigitalgallery, opendigitalgallery.com adresinde sunulan ücretsiz ve
        tarayıcı tabanlı bir galeri duvarı tasarlayıcısıdır. Aracı kullanarak bu
        sayfadaki koşulları kabul etmiş olursunuz. Kabul etmiyorsanız lütfen
        aracı kullanmayın.
      </p>
    ),
    contentTitle: "İçeriğiniz",
    contentBody1: (
      <p>
        Yüklediğiniz görsellerin tüm haklarını siz elinizde tutarsınız. Bunlar
        üzerinde herhangi bir mülkiyet iddiasında bulunmuyoruz ve onları
        görmüyoruz — tarayıcınızdan asla çıkmazlar. Yüklediğiniz görselleri
        kullanma hakkına sahip olduğunuzdan emin olmak sizin sorumluluğunuzdadır.
      </p>
    ),
    contentBody2: (
      <p className="mt-3">
        Bir paylaşım bağlantısı oluşturduğunuzda tasarımın tamamı doğrudan
        bağlantının içine kodlanır. Bağlantıyı gönderdiğiniz herkes tasarımı
        görüntüleyebilir. Paylaşım bağlantılarına, paylaştığınız ya da
        ilettiğiniz herhangi bir bağlantıya nasıl yaklaşıyorsanız öyle yaklaşın.
      </p>
    ),
    useTitle: "Kabul edilebilir kullanım",
    useIntro: "opendigitalgallery'yi şu amaçlarla kullanmamayı kabul edersiniz:",
    useItems: [
      <>kullanma hakkına sahip olmadığınız görselleri yüklemek veya paylaşmak;</>,
      <>reşit olmayanları betimleyen içerikler dahil, yasa dışı içerik yüklemek;</>,
      <>
        hizmeti ya da başkalarının hizmeti kullanımını bozmaya, kötüye kullanmaya
        veya engellemeye çalışmak.
      </>,
    ],
    warrantyTitle: "Garanti yok",
    warrantyBody: (
      <p>
        Araç, açık ya da örtük hiçbir garanti olmaksızın &ldquo;olduğu
        gibi&rdquo; sunulur. Hatasız olacağını, kesintisiz erişilebilir
        olacağını ya da belirli bir amaca uygun olacağını taahhüt etmiyoruz.
        Özellikle gerçek alımları veya kurulumları planlarken aracı kendi
        takdirinizle kullanın.
      </p>
    ),
    liabilityTitle: "Sorumluluğun sınırlandırılması",
    liabilityBody: (
      <p>
        Yasaların izin verdiği azami ölçüde, opendigitalgallery ve onu
        sürdüren kişiler, aracı kullanımınızdan doğan dolaylı, arızi veya sonuçsal
        hiçbir zarardan sorumlu değildir. Doğrudan zararlara ilişkin toplam
        sorumluluğumuz, aracı kullanmak için ödediğiniz tutarla sınırlıdır ki bu
        da sıfırdır.
      </p>
    ),
    changesToolTitle: "Araçtaki değişiklikler",
    changesToolBody: (
      <p>
        Özellikleri istediğimiz zaman ekleyebilir, değiştirebilir veya
        kaldırabilir, hatta aracı tümüyle durdurabiliriz. Makul ölçüde mümkün
        olduğunda, büyük değişiklikler yapmadan önce ana sayfada bilgilendirme
        yaparız.
      </p>
    ),
    changesTermsTitle: "Bu koşullardaki değişiklikler",
    changesTermsBody: (
      <p>
        Bu koşulları zaman zaman güncelleyebiliriz. Güncellediğimizde yukarıdaki
        &ldquo;son güncelleme&rdquo; tarihini yenileriz. Değişikliklerden sonra
        aracı kullanmaya devam etmeniz, güncellenmiş koşulları kabul ettiğiniz
        anlamına gelir.
      </p>
    ),
    contactTitle: "İletişim",
    contactBefore: "Bu koşullar hakkında sorularınız mı var? Bize ",
    contactAfter: " adresinden yazın.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const c = CONTENT[locale];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: {
      canonical: localePath(locale, PATH),
    },
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const c = CONTENT[locale];
  return (
    <LegalPage
      locale={locale}
      path={PATH}
      eyebrow={c.eyebrow}
      title={c.h1}
      lastUpdated={LEGAL_LAST_UPDATED}
    >
      <LegalSection title={c.whatTitle}>{c.whatBody}</LegalSection>

      <LegalSection title="Satışlar">
        <p>
          Poster, baskı, çerçeveli baskı, fotoğraf baskısı ve kişiye özel
          tasarım siparişleri WhatsApp ya da e-posta üzerinden alınır; site
          üzerinden ödeme alınmaz. Bu siparişler{" "}
          <Link href={localePath(locale, "/mesafeli-satis-sozlesmesi")} className={linkClass}>
            Mesafeli Satış Sözleşmesi
          </Link>
          ,{" "}
          <Link href={localePath(locale, "/on-bilgilendirme-formu")} className={linkClass}>
            Ön Bilgilendirme Formu
          </Link>{" "}
          ve{" "}
          <Link href={localePath(locale, "/iade-ve-cayma")} className={linkClass}>
            İade ve Cayma
          </Link>{" "}
          koşullarına tabidir.
        </p>
      </LegalSection>

      <LegalSection title={c.contentTitle}>
        {c.contentBody1}
        {c.contentBody2}
      </LegalSection>

      <LegalSection title={c.useTitle}>
        <p>{c.useIntro}</p>
        <ul>
          {c.useItems.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </LegalSection>

      <LegalSection title={c.warrantyTitle}>{c.warrantyBody}</LegalSection>

      <LegalSection title={c.liabilityTitle}>{c.liabilityBody}</LegalSection>

      <LegalSection title={c.changesToolTitle}>{c.changesToolBody}</LegalSection>

      <LegalSection title={c.changesTermsTitle}>{c.changesTermsBody}</LegalSection>

      <LegalSection title={c.contactTitle}>
        <p>
          {c.contactBefore}
          <a href={`mailto:${SELLER.email}`} className={linkClass}>
            {SELLER.email}
          </a>
          {c.contactAfter}
        </p>
      </LegalSection>
    </LegalPage>
  );
}

const linkClass = "underline decoration-text/25 underline-offset-4 hover:decoration-text";
