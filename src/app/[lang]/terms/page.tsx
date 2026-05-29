import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const PATH = "/terms";

const CONTENT: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    lastUpdated: string;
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
    seeAlso: string;
    seeAlsoLink: string;
  }
> = {
  en: {
    metaTitle: "Terms of Use",
    metaDescription:
      "The terms that apply when you use opendigitalgallery. Free, no account, provided as is.",
    eyebrow: "Terms of Use",
    h1: "Plain rules for a free tool.",
    lastUpdated: "Last updated: May 6, 2026",
    whatTitle: "What this is",
    whatBody: (
      <p>
        opendigitalgallery is a free, browser-based gallery wall designer
        available at opendigitalgallery.com. By using the tool you agree to the
        terms on this page. If you do not agree, please do not use the tool.
      </p>
    ),
    contentTitle: "Your content",
    contentBody1: (
      <p>
        You keep every right to the images you upload. We don&apos;t claim
        ownership over them, and we don&apos;t see them — they never leave your
        browser. You are responsible for making sure you have the right to use
        the images you upload.
      </p>
    ),
    contentBody2: (
      <p className="mt-3">
        When you generate a share link, the full design is encoded in the link
        itself. Anyone you send the link to can view the design. Treat share
        links the way you would treat any link you post or forward.
      </p>
    ),
    useTitle: "Acceptable use",
    useIntro: "You agree not to use opendigitalgallery to:",
    useItems: [
      <>upload or share images you don&apos;t have the right to use;</>,
      <>upload illegal content, including content that depicts minors;</>,
      <>
        attempt to break, abuse, or interfere with the service or other
        people&apos;s use of it.
      </>,
    ],
    warrantyTitle: "No warranty",
    warrantyBody: (
      <p>
        The tool is provided &ldquo;as is,&rdquo; without warranties of any
        kind, express or implied. We don&apos;t promise that it will be free of
        bugs, available without interruption, or fit for any particular purpose.
        Use it at your own discretion, especially when planning real purchases
        or installations.
      </p>
    ),
    liabilityTitle: "Limitation of liability",
    liabilityBody: (
      <p>
        To the fullest extent permitted by law, opendigitalgallery and the
        people who maintain it are not liable for any indirect, incidental, or
        consequential damages arising from your use of the tool. Our total
        liability for any direct damages is limited to the amount you paid to
        use the tool, which is zero.
      </p>
    ),
    changesToolTitle: "Changes to the tool",
    changesToolBody: (
      <p>
        We may add, change, or remove features at any time, and we may
        discontinue the tool altogether. Where reasonably possible, we will give
        notice on the homepage before making large changes.
      </p>
    ),
    changesTermsTitle: "Changes to these terms",
    changesTermsBody: (
      <p>
        We may update these terms from time to time. If we do, we will update
        the &ldquo;last updated&rdquo; date above. Continued use of the tool
        after changes means you accept the updated terms.
      </p>
    ),
    contactTitle: "Contact",
    contactBefore: "Questions about these terms? Write to ",
    contactAfter: ".",
    seeAlso: "See also: ",
    seeAlsoLink: "Privacy Policy",
  },
  tr: {
    metaTitle: "Kullanım Koşulları",
    metaDescription:
      "opendigitalgallery'yi kullanırken geçerli olan koşullar. Ücretsiz, hesapsız, olduğu gibi sunulur.",
    eyebrow: "Kullanım Koşulları",
    h1: "Ücretsiz bir araç için yalın kurallar.",
    lastUpdated: "Son güncelleme: 6 Mayıs 2026",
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
    seeAlso: "Ayrıca bakınız: ",
    seeAlsoLink: "Gizlilik Politikası",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const c = CONTENT[locale];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: {
      canonical: localePath(locale, PATH),
      languages: hreflangFor(PATH),
    },
    robots: { index: false, follow: true },
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const c = CONTENT[locale];
  return (
    <WallProvider>
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 py-12 md:py-20 text-[15px] leading-relaxed text-text">
          <p className="text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
            {c.eyebrow}
          </p>
          <h1 className="mt-2 text-[32px] md:text-[40px] font-bold leading-tight tracking-tight">
            {c.h1}
          </h1>
          <p className="mt-3 text-text-muted text-[13px]">{c.lastUpdated}</p>

          <Section title={c.whatTitle}>{c.whatBody}</Section>

          <Section title={c.contentTitle}>
            {c.contentBody1}
            {c.contentBody2}
          </Section>

          <Section title={c.useTitle}>
            <p>{c.useIntro}</p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              {c.useItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section title={c.warrantyTitle}>{c.warrantyBody}</Section>

          <Section title={c.liabilityTitle}>{c.liabilityBody}</Section>

          <Section title={c.changesToolTitle}>{c.changesToolBody}</Section>

          <Section title={c.changesTermsTitle}>{c.changesTermsBody}</Section>

          <Section title={c.contactTitle}>
            <p>
              {c.contactBefore}
              <a
                href="mailto:opendigitalgallery@gmail.com"
                className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
              >
                opendigitalgallery@gmail.com
              </a>
              {c.contactAfter}
            </p>
          </Section>

          <p className="mt-10 text-text-muted text-[13px]">
            {c.seeAlso}
            <Link
              href={localePath(locale, "/privacy")}
              className="underline decoration-text-muted/40 underline-offset-4 hover:decoration-text hover:text-text"
            >
              {c.seeAlsoLink}
            </Link>
            .
          </p>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-[18px] font-bold leading-tight">{title}</h2>
      <div className="mt-3 text-text/90">{children}</div>
    </section>
  );
}
