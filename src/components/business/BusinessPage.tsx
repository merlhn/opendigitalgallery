"use client";

import { useState } from "react";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import { CONTACT_EMAIL, whatsappLink } from "@/lib/contact";
import SiteHeader from "@/components/SiteHeader";
import RelatedPages from "@/components/seo/RelatedPages";
import Footer from "@/components/Footer";
import { FramedPrint, SectionHeading, SplitHero, posterHero } from "@/components/marketing";
import { Chips, Field, FaqSection, inputClass } from "@/components/custom/formParts";

// Business page (/isletmeler): architecture offices, hotels, cafés and
// restaurants. It says what we do and how we work, then collects a free
// consultation request as a WhatsApp message (no backend, like /ozel-istek).
// Claims are only what the business offers: custom sizes, bulk pricing,
// corporate invoice and payment terms, no minimum order, shipping only (no
// installation or site visit). No client names or project photos until
// there are real ones.

const SECTORS: {
  slug: string;
  title: string;
  desc: string;
  prints: [string, string];
  link?: { href: string; label: string };
}[] = [
  {
    slug: "otel",
    title: "Oteller",
    desc: "Lobi, koridor ve odalar için birbirine uyan bir poster seçkisi hazırlıyoruz. Aynı posterden ve aynı çerçeveden istediğin kadar sipariş verebilirsin; baskı ve çerçeve duvarının ölçüsüne göre üretilir. Toplu siparişte özel fiyat ve kurumsal fatura sunuyoruz.",
    prints: ["vintage-pool-day", "tennis-match-by-the-sea"],
  },
  {
    slug: "kafe-restoran",
    title: "Kafe ve restoranlar",
    desc: "Mekânının karakterine uyan posterleri birlikte seçelim; tek bir duvardan bütün salona kadar. Minimum adet yok, bir posterle başlayıp sonra ekleyebilirsin. Standart boyutlar duvarına uymuyorsa özel ölçüde basıp çerçeveliyoruz.",
    prints: ["hot-dog-spot-london", "montreux-jazz-1983"],
    link: { href: "/posters/c/kafe-restoran", label: "Kafe ve restoran posterleri" },
  },
  {
    // The footer links to #mimarlik, so the anchor keeps its name.
    slug: "mimarlik",
    title: "Ofisler ve mimarlık ofisleri",
    desc: "Toplantı odası, giriş ya da çalışma alanı için poster seçkisini ve çerçeve önerisini ücretsiz hazırlıyoruz. Mimarlık ve iç mimarlık ofisleri için baskıyı ve çerçeveyi projenin ölçülerine göre üretiyoruz. Siparişine kurumsal fatura kesilir.",
    prints: ["max-bill", "joan-miro-granollers"],
    link: { href: "/posters/c/ofis", label: "Ofis tabloları ve posterleri" },
  },
];

const OFFERS = [
  {
    title: "Ücretsiz danışmanlık",
    desc: "Mekânını ve ihtiyacını dinliyor; poster seçkisini, ölçüleri ve çerçeve önerisini ücretsiz hazırlıyoruz.",
  },
  {
    title: "Özel ölçü",
    desc: "Baskıyı ve çerçeveyi duvarının ölçüsüne göre üretiyoruz.",
  },
  {
    title: "Toplu siparişe özel fiyat",
    desc: "Toplu siparişlerde indirimli fiyat, kurumsal fatura ve vadeli ödeme seçenekleri sunuyoruz.",
  },
  {
    title: "Minimum adet yok",
    desc: "Tek bir posterle de başlayabilirsin; minimum sipariş adedi yok.",
  },
  {
    title: "Katalogdan ya da kendi görselin",
    desc: "Seçkimizdeki posterlerden seçebilir ya da kendi fotoğrafını, tasarımını bastırabilirsin.",
  },
  {
    title: "Güvenli kargo",
    desc: "Her sipariş kargoyla gönderilir; yolda zarar görürse yenisini gönderiyoruz.",
  },
];

const STEPS = [
  {
    title: "Bize ulaş",
    desc: "Mekânını, duvar ölçülerini ve aklındaki tarzı anlat; birkaç fotoğraf göndermen yeterli.",
  },
  {
    title: "Ücretsiz öneri",
    desc: "Poster seçkisini, ölçüleri ve çerçeveyi fiyat teklifiyle birlikte hazırlayıp sana iletiyoruz.",
  },
  {
    title: "Üretim",
    desc: "Onayınla birlikte her baskı ve çerçeve siparişine özel üretilir.",
  },
  {
    title: "Teslimat",
    desc: "Siparişin paketlenip kargoyla adresine gönderilir.",
  },
];

const SECTOR_OPTIONS = ["Mimarlık / iç mimarlık", "Otel", "Kafe / restoran", "Ofis", "Diğer"];

const FAQ = [
  {
    q: "Danışmanlık ücretli mi?",
    a: "Hayır. Poster seçkisini, ölçüleri ve çerçeve önerisini ücretsiz hazırlıyoruz; siparişe karar vermek sana kalır.",
  },
  {
    q: "Özel ölçüde baskı yapıyor musunuz?",
    a: "Evet. İşletme siparişlerinde baskıyı ve çerçeveyi duvarının ölçüsüne göre üretiyoruz.",
  },
  {
    q: "Minimum sipariş adedi var mı?",
    a: "Hayır, tek bir posterle de başlayabilirsin.",
  },
  {
    q: "Kurumsal fatura ve vadeli ödeme mümkün mü?",
    a: "Evet. Toplu siparişlerde indirimli fiyatı, kurumsal fatura ve vadeli ödeme seçeneklerini teklifle birlikte iletiyoruz.",
  },
  {
    q: "Montaj ya da yerinde keşif yapıyor musunuz?",
    a: "Hayır, montaj ve yerinde keşif hizmeti vermiyoruz. Siparişler kargoyla gönderilir; çerçeveli baskılar arkalarındaki askı aparatıyla tek kancaya asılır.",
  },
  {
    q: "Hangi kağıt ve çerçeveler kullanılıyor?",
    a: "Baskılar 300 gram mat kuşe kağıda yapılır. Standart çerçevelerimiz meşe, ceviz, huş ya da siyah ahşaptır ve önlerinde cam yerine yansıma yapmayan dayanıklı plastik koruma paneli bulunur. İstersen farklı bir çerçeve de kullanabiliriz.",
  },
];

export default function BusinessPage() {
  return (
    <WallProvider>
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip">
        <SiteHeader />
        <main>
          <SplitHero
            title="İşletmeler için poster ve çerçeveli tablo"
            titleClassName="text-[38px] md:text-[44px] lg:text-[56px] xl:text-[70px]"
            body="Mekânının duvarları için poster seçkisi, özel ölçüde baskı ve çerçeve. Oteller, kafe ve restoranlar, ofisler; ücretsiz danışmanlıkla başlayalım."
            cta={{ href: "#danismanlik", label: "Ücretsiz danışmanlık al" }}
            image={posterHero("summer-people")}
          />
          <Sectors />
          <Offers />
          <Steps />
          <ConsultationForm />
          <FaqSection items={FAQ} />
          <RelatedPages
            links={[
              { href: "/posters/c/kafe-restoran", label: "Kafe ve restoran için posterler" },
              { href: "/posters/c/ofis", label: "Ofis tabloları ve posterleri" },
              { href: "/cerceveler", label: "Poster çerçeveleri" },
              { href: "/ozel-istek", label: "Kendi tasarımını bastır" },
              { href: "/app", label: "Ücretsiz duvar tasarlayıcı" },
              { href: "/app/sablon", label: "Hazır duvar düzenleri" },
            ]}
          />
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}

/* --------------------------------- sectors --------------------------------- */

function Sectors() {
  return (
    <section className="pt-section">
      <SectionHeading
        title="Kimler için"
        subtitle="Otellerden ofislere, duvarı olan her işletme için."
      />
      <ul className="mt-head site-container grid gap-x-4 gap-y-8 md:gap-y-12 md:grid-cols-3">
        {SECTORS.map((s) => (
          <li key={s.slug} id={s.slug} className="scroll-mt-32 flex flex-col">
            <div aria-hidden="true" className="relative aspect-[4/3] rounded-[16px] bg-card overflow-hidden flex items-center justify-center gap-[6%]">
              <FramedPrint slug={s.prints[0]} frame={4} mat={7} className="w-[30%]" />
              <FramedPrint slug={s.prints[1]} frame={4} mat={7} className="w-[30%]" />
            </div>
            <h3 className="mt-4 text-[22px] font-medium tracking-[-0.015em]">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-text/70">{s.desc}</p>
            {s.link && (
              <p className="mt-3 text-[15px]">
                <Link href={s.link.href} className="underline decoration-text/25 underline-offset-4 hover:decoration-text">
                  {s.link.label}
                </Link>
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* --------------------------------- offers ---------------------------------- */

function Offers() {
  return (
    <section className="pt-section">
      <SectionHeading title="Neler sunuyoruz" subtitle="İşletmene özel, baştan sona tek muhatap." />
      <ul className="mt-head site-container grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {OFFERS.map((o) => (
          <li key={o.title} className="rounded-[20px] bg-card p-6 md:p-8">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 20 20" className="h-6 w-6 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <circle cx="10" cy="10" r="8.25" />
                <path d="M6.5 10.2l2.4 2.4 4.6-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h3 className="text-[20px] md:text-[22px] font-medium tracking-[-0.015em]">{o.title}</h3>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-text/70">{o.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------------------------- steps ---------------------------------- */

function Steps() {
  return (
    <section className="pt-section">
      <SectionHeading title="Nasıl çalışıyoruz" subtitle="İlk mesajdan teslimata dört adım." />
      <ol className="mt-head site-container grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="rounded-[20px] ring-1 ring-black/[0.07] p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-text text-white text-[14px] font-medium tabular-nums">
                {i + 1}
              </span>
              <h3 className="text-[20px] md:text-[22px] font-medium tracking-[-0.015em]">{s.title}</h3>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-text/70">{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* --------------------------- consultation form ----------------------------- */

function ConsultationForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [sector, setSector] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [sentHref, setSentHref] = useState<string | null>(null);

  const buildMessage = () =>
    [
      "Merhaba,",
      "",
      "İşletmemiz için ücretsiz danışmanlık almak istiyoruz.",
      "",
      `- Ad soyad: ${name.trim()}`,
      `- İşletme: ${company.trim()}`,
      `- Sektör: ${sector || "Belirtilmedi"}`,
      "",
      "İhtiyacımız:",
      details.trim(),
    ].join("\n");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim() || !details.trim()) {
      setError("Adını, işletmenin adını ve ihtiyacını yazman yeterli.");
      return;
    }
    setError("");
    const href = whatsappLink(buildMessage());
    window.open(href, "_blank", "noopener,noreferrer");
    setSentHref(href);
  };

  const mailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("İşletmeler için danışmanlık")}`;

  return (
    <section id="danismanlik" className="scroll-mt-32 pt-section">
      <SectionHeading
        title="Ücretsiz danışmanlık al"
        subtitle="Formu doldur; mesajın WhatsApp'ta hazır açılır, mekânının fotoğraflarını aynı sohbete ekleyebilirsin."
      />
      {/* Same column as the sections above (site-container). */}
      <div className="mt-head site-container">
        {sentHref ? (
          <div className="rounded-[20px] bg-card p-8 md:p-12 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-white">
              <svg viewBox="0 0 16 16" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 8.5l3 3 6-7" />
              </svg>
            </span>
            <h3 className="mt-6 text-[26px] md:text-[30px] font-medium tracking-[-0.02em]">Mesajın hazır</h3>
            <p className="mt-3 max-w-[460px] mx-auto text-[16px] leading-relaxed text-text/75">
              WhatsApp&apos;ta mesajı gönder; ihtiyacını inceleyip sana oradan dönüş yapacağız.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a href={sentHref} target="_blank" rel="noopener noreferrer" className="btn-pill btn-accent h-12 px-10 text-[16px]">
                WhatsApp&apos;ı tekrar aç
              </a>
              <button type="button" onClick={() => setSentHref(null)} className="btn-pill btn-outline h-12 px-10 text-[16px]">
                Formu düzenle
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="rounded-[20px] ring-1 ring-black/[0.07] p-6 md:p-10 flex flex-col gap-8">
            <div className="grid gap-8 sm:grid-cols-2">
              <Field label="Ad soyad">
                <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </Field>
              <Field label="İşletme adı">
                <input className={inputClass} value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
              </Field>
            </div>

            <Field label="Sektör" hint="İsteğe bağlı">
              <Chips name="Sektör" options={SECTOR_OPTIONS} value={sector} onChange={setSector} />
            </Field>

            <Field label="İhtiyacın">
              <textarea
                className={`${inputClass} h-auto min-h-[140px] py-3 resize-y`}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Mekânını anlat: kaç duvar, yaklaşık ölçüler, aklındaki tarz, ne zamana lazım…"
              />
            </Field>

            {error && (
              <p role="alert" className="text-[14px] text-brand-red">
                {error}
              </p>
            )}

            <div>
              <button type="submit" className="btn-pill btn-accent h-14 w-full text-[17px]">
                WhatsApp&apos;tan danışmanlık iste
              </button>
              <p className="mt-4 text-center text-[14px] text-text/65">
                E-postayı mı tercih edersin?{" "}
                <a href={mailHref} className="underline decoration-text/25 underline-offset-4 hover:decoration-text">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
