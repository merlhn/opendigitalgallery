import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const PATH = "/privacy";

const CONTENT: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    lastUpdated: string;
    shortTitle: string;
    shortBody: React.ReactNode;
    browserTitle: string;
    browserItems: React.ReactNode[];
    collectTitle: string;
    collectBody1: React.ReactNode;
    collectBody2: React.ReactNode;
    cookiesTitle: string;
    cookiesBody: React.ReactNode;
    childrenTitle: string;
    childrenBody: React.ReactNode;
    changesTitle: string;
    changesBody: React.ReactNode;
    contactTitle: string;
    contactBefore: string;
    contactAfter: string;
    seeAlso: string;
    seeAlsoLink: string;
  }
> = {
  en: {
    metaTitle: "Privacy Policy",
    metaDescription:
      "How opendigitalgallery handles your data. Short version: your images and designs stay in your browser; we only collect anonymous usage analytics.",
    eyebrow: "Privacy Policy",
    h1: "Your wall, your data.",
    lastUpdated: "Last updated: May 6, 2026",
    shortTitle: "The short version",
    shortBody: (
      <p>
        opendigitalgallery is a free, browser-based tool. The images you upload
        and the designs you build never leave your browser. We don&apos;t
        require an account. We collect only anonymous usage analytics so we can
        see which features people use.
      </p>
    ),
    browserTitle: "What stays in your browser",
    browserItems: [
      <>
        Every image you upload is read locally by your browser. It is not
        transmitted to our servers, and we never see it.
      </>,
      <>
        Your in-progress design (which images, where they sit, which frames they
        have) lives in your browser&apos;s memory and local storage. It is not
        synced anywhere.
      </>,
      <>
        When you create a share link, the entire design is encoded into the URL
        itself. We do not store the link or its contents on a server. Whoever
        has the link can view that design — that is the only way it travels.
      </>,
    ],
    collectTitle: "What we do collect",
    collectBody1: (
      <p>
        We use Google Analytics 4 to understand aggregate usage — page views,
        button clicks, browser type, approximate location at the country/region
        level, and similar non-identifying signals. Google Analytics may set
        cookies in your browser for this purpose.
      </p>
    ),
    collectBody2: (
      <p className="mt-3">
        We do not collect names, email addresses, or any account data, because
        there are no accounts. We do not sell, rent, or share data with
        advertisers. We do not run third-party ad trackers.
      </p>
    ),
    cookiesTitle: "Cookies",
    cookiesBody: (
      <p>
        The only cookies set by this site come from Google Analytics. You can
        block them through your browser settings or a cookie blocker without
        affecting how the tool works.
      </p>
    ),
    childrenTitle: "Children",
    childrenBody: (
      <p>
        opendigitalgallery is a general-audience design tool and is not directed
        at children under 13. We do not knowingly collect data from children.
      </p>
    ),
    changesTitle: "Changes to this policy",
    changesBody: (
      <p>
        If we change how the tool handles data, we will update this page and
        revise the &ldquo;last updated&rdquo; date above. Material changes will
        be announced on the homepage.
      </p>
    ),
    contactTitle: "Contact",
    contactBefore: "Questions, requests, or anything else, write to ",
    contactAfter: ".",
    seeAlso: "See also: ",
    seeAlsoLink: "Terms of Use",
  },
  tr: {
    metaTitle: "Gizlilik Politikası",
    metaDescription:
      "opendigitalgallery verilerinizi nasıl ele alıyor? Kısacası: görselleriniz ve tasarımlarınız tarayıcınızda kalır; biz yalnızca anonim kullanım istatistikleri toplarız.",
    eyebrow: "Gizlilik Politikası",
    h1: "Duvarın senin, verin senin.",
    lastUpdated: "Son güncelleme: 6 Mayıs 2026",
    shortTitle: "Kısa özet",
    shortBody: (
      <p>
        opendigitalgallery, ücretsiz ve tarayıcı tabanlı bir araçtır.
        Yüklediğiniz görseller ve oluşturduğunuz tasarımlar tarayıcınızdan asla
        çıkmaz. Hesap açmanızı istemiyoruz. Yalnızca hangi özelliklerin
        kullanıldığını görebilmek için anonim kullanım istatistikleri topluyoruz.
      </p>
    ),
    browserTitle: "Tarayıcınızda kalanlar",
    browserItems: [
      <>
        Yüklediğiniz her görsel tarayıcınız tarafından yerel olarak okunur.
        Sunucularımıza iletilmez ve biz onu hiçbir zaman görmeyiz.
      </>,
      <>
        Üzerinde çalıştığınız tasarım (hangi görseller, nerede durdukları, hangi
        çerçevelere sahip oldukları) tarayıcınızın belleğinde ve yerel
        depolamasında durur. Hiçbir yere eşitlenmez.
      </>,
      <>
        Bir paylaşım bağlantısı oluşturduğunuzda tasarımın tamamı doğrudan
        bağlantının içine kodlanır. Bağlantıyı veya içeriğini bir sunucuda
        saklamayız. Bağlantıya sahip olan herkes o tasarımı görüntüleyebilir —
        tasarım yalnızca bu yolla yayılır.
      </>,
    ],
    collectTitle: "Topladıklarımız",
    collectBody1: (
      <p>
        Toplam kullanımı anlamak için Google Analytics 4 kullanıyoruz — sayfa
        görüntülemeleri, buton tıklamaları, tarayıcı türü, ülke/bölge düzeyinde
        yaklaşık konum ve benzeri, kimliği belirlemeyen sinyaller. Google
        Analytics bu amaçla tarayıcınıza çerez yerleştirebilir.
      </p>
    ),
    collectBody2: (
      <p className="mt-3">
        Ad, e-posta adresi veya herhangi bir hesap verisi toplamıyoruz; çünkü
        hesap diye bir şey yok. Verileri reklamverenlere satmaz, kiralamaz ya da
        paylaşmayız. Üçüncü taraf reklam izleyicileri çalıştırmayız.
      </p>
    ),
    cookiesTitle: "Çerezler",
    cookiesBody: (
      <p>
        Bu sitenin yerleştirdiği tek çerezler Google Analytics&apos;ten gelir.
        Aracın çalışmasını etkilemeden bunları tarayıcı ayarlarınızdan veya bir
        çerez engelleyiciyle engelleyebilirsiniz.
      </p>
    ),
    childrenTitle: "Çocuklar",
    childrenBody: (
      <p>
        opendigitalgallery genel kitleye yönelik bir tasarım aracıdır ve 13 yaş
        altı çocuklara yönelik değildir. Çocuklardan bilerek veri toplamayız.
      </p>
    ),
    changesTitle: "Bu politikadaki değişiklikler",
    changesBody: (
      <p>
        Aracın verileri ele alma biçimini değiştirirsek bu sayfayı günceller ve
        yukarıdaki &ldquo;son güncelleme&rdquo; tarihini yenileriz. Önemli
        değişiklikler ana sayfada duyurulur.
      </p>
    ),
    contactTitle: "İletişim",
    contactBefore: "Sorularınız, talepleriniz ya da başka bir şey için bize ",
    contactAfter: " adresinden yazın.",
    seeAlso: "Ayrıca bakınız: ",
    seeAlsoLink: "Kullanım Koşulları",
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

export default async function PrivacyPage({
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

          <Section title={c.shortTitle}>{c.shortBody}</Section>

          <Section title={c.browserTitle}>
            <ul className="list-disc pl-5 space-y-1.5">
              {c.browserItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section title={c.collectTitle}>
            {c.collectBody1}
            {c.collectBody2}
          </Section>

          <Section title={c.cookiesTitle}>{c.cookiesBody}</Section>

          <Section title={c.childrenTitle}>{c.childrenBody}</Section>

          <Section title={c.changesTitle}>{c.changesBody}</Section>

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
              href={localePath(locale, "/terms")}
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
