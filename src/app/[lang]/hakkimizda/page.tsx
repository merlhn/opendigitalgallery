import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { CONTACT_EMAIL, WHATSAPP_NUMBER, whatsappDisplay } from "@/lib/contact";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { SELLER } from "@/lib/legal";
import { POSTERS } from "@/lib/posters";
import { GOOGLE_MAPS_URL, GOOGLE_RATING } from "@/lib/reviews";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { brandTitle } from "@/lib/seoTitle";

const SITE_URL = "https://opendigitalgallery.com";
const PATH = "/hakkimizda";

const META = {
  title: "Hakkımızda · posterleri nasıl seçip basıyoruz",
  description:
    "opendigitalgallery kimdir, posterler nasıl seçilir, hangi kâğıda ve hangi makinede basılır, çerçeveler nasıldır, bize nasıl ulaşırsın: kısa ve açık cevaplar.",
};

// Text only, by the owner's choice (19 December 2026). Every statement here
// is a fact the rest of the site also gives; add none that isn't confirmed.
const SECTIONS: { heading: string; paragraphs: string[] }[] = [
  {
    heading: "Ne yapıyoruz",
    paragraphs: [
      `opendigitalgallery, poster ve çerçeveli tablo satan çevrimiçi bir galeri. Katalogda ${POSTERS.length} poster var: film ve festival afişleri, Van Gogh'tan Hopper'a ünlü tablolar, caz konserleri, şehirler, spor, tipografi ve soyut sanat.`,
      "Her posteri üç biçimde alabilirsin: kendin bastıracağın dijital dosya, kâğıda baskı ya da asılmaya hazır çerçeveli tablo. Kendi fotoğrafını ya da tasarımını da gönderebilirsin; özel istekte ölçüyü sen belirlersin.",
    ],
  },
  {
    heading: "Posterleri nasıl seçiyoruz",
    paragraphs: [
      "Bir poster kataloğa girmeden önce dosyasının çözünürlüğüne bakıyoruz ve onu yalnızca net çıkacağı boylarda satıyoruz. Bu yüzden bazı posterlerde 60 × 90 cm seçeneğini görmezsin.",
      "Her posterin sayfasında neyin posteri olduğunu anlatıyoruz: eseri kimin yaptığını, yılını, hangi film ya da etkinlik için tasarlandığını. Eski bir afişten esinlenen yeni tasarımları da açıkça belirtiyoruz.",
    ],
  },
  {
    heading: "Baskı ve kâğıt",
    paragraphs: [
      "Posterini sen sipariş verince basıyoruz. Baskıda HP Indigo dijital baskı makinesi ve 300 gram mat kuşe kâğıt kullanıyoruz. Mat yüzey lambayı ve pencereyi yansıtmaz, renkler her açıdan rahat okunur.",
    ],
  },
  {
    heading: "Çerçeveler",
    paragraphs: [
      "Dört ahşap çerçeve rengimiz var: meşe, ceviz, huş ve siyah. Ön yüzü 1 cm genişliğinde, derinliği 3 cm. Önünde cam yerine kırılmayan ve yansıma yapmayan bir koruma paneli bulunur. Askı aparatı arkasında takılı gelir, tek kancayla asarsın.",
    ],
  },
  {
    heading: "Duvarında önceden gör",
    paragraphs: [
      "Hangi boyun yakışacağına karar vermek zor olabilir. Ücretsiz duvar tasarlayıcımızda duvarının ölçüsünü girer, posterleri gerçek ölçekte yerleştirir ve düzeni ölçüleriyle birlikte PDF olarak indirirsin. Üyelik gerekmez.",
    ],
  },
  {
    heading: "Sipariş ve teslimat",
    paragraphs: [
      "Siparişini WhatsApp'tan tamamlarız; sorularını da aynı sohbette cevaplarız. Kargo ücretsizdir. Her poster sana özel basıldığı için iade almıyoruz, ama yolda hasar görürse ya da kaybolursa yenisini gönderiyoruz.",
    ],
  },
];

const LINK = "underline underline-offset-4 decoration-text/30 hover:decoration-text transition-colors";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const path = localePath(locale, PATH);
  return {
    title: { absolute: brandTitle(META.title) },
    description: META.description,
    alternates: { canonical: path },
    openGraph: { title: META.title, description: META.description, url: path, type: "website", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title: META.title, description: META.description, images: [SHARE_IMAGE] },
  };
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Hakkımızda",
    description: META.description,
    url: `${SITE_URL}${localePath(locale, PATH)}`,
    inLanguage: "tr",
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };
  return (
    <WallProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <div className="site-container pt-6 pb-section">
            <Breadcrumb items={[{ name: "Ana Sayfa", href: localePath(locale, "/") }, { name: "Hakkımızda" }]} />
            <header className="mt-head">
              <h1 className="display text-balance text-[38px] md:text-[56px]">Hakkımızda</h1>
              <p className="mt-5 md:mt-6 text-[17px] md:text-[19px] leading-[1.5] text-text/75">
                Duvarına asacağın posteri seçiyor, siparişin üzerine basıyor ve istersen çerçeveleyip gönderiyoruz.
              </p>
            </header>
            <div className="mt-section">
              {SECTIONS.map((s) => (
                <section key={s.heading} className="border-t border-text/10 pt-6 md:pt-8 [&+&]:mt-10 md:[&+&]:mt-12">
                  <h2 className="text-[22px] md:text-[26px] font-medium tracking-[-0.015em]">{s.heading}</h2>
                  <div className="mt-3 md:mt-4 text-[15px] md:text-[16px] leading-[1.65] text-text/75 [&_p+p]:mt-4">
                    {s.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
              <section className="mt-10 md:mt-12 border-t border-text/10 pt-6 md:pt-8">
                <h2 className="text-[22px] md:text-[26px] font-medium tracking-[-0.015em]">Bize ulaş</h2>
                <div className="mt-3 md:mt-4 text-[15px] md:text-[16px] leading-[1.65] text-text/75 [&_p+p]:mt-4">
                  <p>
                    WhatsApp:{" "}
                    <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className={LINK}>
                      {whatsappDisplay()}
                    </a>
                    . E-posta:{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                  <p>
                    Müşterilerimizin yorumlarını{" "}
                    <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
                      Google Haritalar sayfamızda
                    </a>{" "}
                    okuyabilirsin: {GOOGLE_RATING.count} değerlendirme, ortalama {GOOGLE_RATING.score.toLocaleString("tr-TR", { minimumFractionDigits: 1 })} puan.
                  </p>
                  <p>opendigitalgallery, {SELLER.name} şirketinin markasıdır.</p>
                </div>
                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
                  {[
                    { href: "/posters", label: "Tüm posterler" },
                    { href: "/cerceveler", label: "Poster çerçeveleri" },
                    { href: "/app", label: "Ücretsiz duvar tasarlayıcı" },
                    { href: "/ozel-istek", label: "Özel istek" },
                    { href: "/isletmeler", label: "İşletmeler için poster ve tablo" },
                    { href: "/sikca-sorulan-sorular", label: "Sıkça sorulan sorular" },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link href={localePath(locale, l.href)} className={LINK}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
