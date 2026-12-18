import Image from "next/image";
import Link from "next/link";
import { GUIDES } from "@/lib/guides";
import { localePath, type Locale } from "@/lib/i18n";

// The long read under the editor: what the wall designer does, step by
// step, in the words people search with ("duvar tasarlayıcı", "galeri
// duvarı planlama"). Typography-led: a heading column that stays put,
// numbered rows split by hairlines, then links to the guides (/rehber)
// and one button back to the editor. Facts follow the editor's own
// labels in lib/i18n.ts (wall settings, library, presets, print-quality
// indicator, PDF). Each step row leaves room for a cropped screenshot of
// the editor at that step; those are added later.

const STEPS: { title: string; body: string }[] = [
  {
    title: "Duvarını tanımla",
    body: "Duvarı düzenle'den genişliği ve yüksekliği santimetre olarak gir, duvar rengini beyaz bırak ya da kendi rengini seç. Ölçüleri göster seçeneğiyle her çerçevenin duvardaki yeri ve aralıkları santimetre olarak görünür.",
  },
  {
    title: "Görselleri ekle",
    body: "Kitaplığa galerimizden poster ekle ya da kendi JPG, PNG ve WebP dosyalarını (en fazla 25 MB) sürükleyip bırak. Bir posterin sayfasındaki \"Duvarında gör\" düğmesi posteri doğrudan buraya getirir.",
  },
  {
    title: "Bir düzen seç ya da kendin kur",
    body: "Hazır düzenler: seçki (tek parça), yan yana, üst üste, ızgara, üçleme ve asimetrik. İstersen boş çerçeveler ekleyerek yerleşimi önce planla, görselleri sonra yerleştir; her parçayı tuvalde sürükleyerek taşı.",
  },
  {
    title: "Boyutu ve çerçeveyi seç",
    body: "Her parça için baskı boyutunu ve çerçeveyi seç: mağazadaki meşe, ceviz, huş ya da siyah çerçeve, ya da çerçevesiz. Çerçeveyle birlikte toplam dış ölçü anında hesaplanır. Döndür, çevir, en-boy oranını kilitle. Baskı kalitesi göstergesi görselin çözünürlüğünün seçtiğin boyuta yetip yetmediğini söyler: yakından bile net, duvar mesafesinde net, yalnızca uzaktan kabul edilebilir ya da yetersiz.",
  },
  {
    title: "PDF indir, sipariş ver",
    body: "Bittiğinde düzeni ölçüleriyle PDF olarak indir; asarken ya da çerçeveciye götürürken elinde olsun. Beğendiğin posteri kendi sayfasından baskı ya da çerçeveli tablo olarak sepete ekle, siparişi WhatsApp'tan tamamla.",
  },
];

// Three walls made in the designer and exported as its PDF; the images are
// the PDF's wall renders (public/ornek-duvarlar). Every wall is 400 × 250 cm.
const EXAMPLES: { file: string; title: string; body: string }[] = [
  { file: "/ornek-duvarlar/ornek-duvar-1.webp", title: "Üç büyük poster yan yana", body: "Aynı boyda üç poster, eşit aralıkla; kanepe ya da yatak başı üstü için en sakin düzen." },
  { file: "/ornek-duvarlar/ornek-duvar-2.webp", title: "Bir büyük parça, yanında üçlü", body: "Solda tek büyük poster, sağda iki küçük ve altlarında bir yatay; büyük duvar için odaklı düzen." },
  { file: "/ornek-duvarlar/ornek-duvar-3.webp", title: "İki sıra, altı çerçeve", body: "Yatay ve dikey parçalar iki sırada, üst ve alt kenarlar hizalı; koleksiyon duvarı." },
];

export default function AppGuide({ locale }: { locale: Locale }) {
  const href = (path: string) => localePath(locale, path);

  return (
    <section id="nasil-calisir" className="scroll-mt-32 site-container pt-section pb-section" aria-labelledby="nasil-calisir-baslik">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-3">
        {/* Heading column: stays put while the steps scroll on wide screens. */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="nasil-calisir-baslik" className="display text-balance text-[28px] md:text-[34px] leading-[1.1]">
            Duvar tasarlayıcı nasıl çalışır?
          </h2>
          <p className="mt-3 md:mt-4 text-[15px] md:text-[16px] leading-[1.6] text-text/70">
            Duvar tasarlayıcı, posterleri ve kendi görsellerini duvarının gerçek ölçüsünde yerleştirip asmadan önce görmeni
            sağlayan ücretsiz bir araç. Kayıt, kurulum ve ödeme yok; tarayıcıda açılır, tablet, dizüstü ve masaüstünde çalışır.
          </p>
        </div>

        {/* Steps: number · title · body, one hairline row each. */}
        <ol className="lg:col-span-2 border-t border-text/10">
          {STEPS.map((step, i) => (
            <li key={step.title} className="grid gap-x-6 gap-y-1 py-6 md:py-7 border-b border-text/10 grid-cols-[3rem_1fr] md:grid-cols-[4rem_minmax(0,14rem)_1fr]">
              <p className="display text-[28px] md:text-[34px] leading-none text-text/25 tabular-nums">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="text-[17px] md:text-[18px] font-medium tracking-[-0.01em] self-start md:pt-1">{step.title}</h3>
              <p className="col-start-2 md:col-start-3 text-[14px] md:text-[15px] leading-[1.65] text-text/65 md:pt-1">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Example walls from the designer, each with its PDF render. */}
      <div className="mt-section">
        <h3 className="text-[17px] md:text-[18px] font-medium tracking-[-0.01em]">Örnek duvarlar</h3>
        <p className="mt-1 text-[14px] md:text-[15px] leading-[1.6] text-text/65">Tasarlayıcıda kurulmuş üç duvar, 400 × 250 cm; her çerçevenin ölçüsü altında yazıyor.</p>
        <ul className="mt-head grid gap-x-6 gap-y-8 md:grid-cols-3">
          {EXAMPLES.map((e) => (
            <li key={e.file}>
              <div className="card-paper relative aspect-[16/10] overflow-hidden rounded-[16px]">
                {/* Multiply blends the render's white wall into the card's grain. */}
                <Image src={e.file} alt={`${e.title}: 400 × 250 cm duvarda çerçeveli posterler`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover mix-blend-multiply" />
              </div>
              <p className="mt-3 text-[16px] font-medium tracking-[-0.01em]">{e.title}</p>
              <p className="mt-1 text-[14px] leading-[1.55] text-text/65">{e.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[15px]">
          <Link href={href("/app/sablon")} className="font-medium text-accent underline underline-offset-4 decoration-accent/40">
            Altı hazır düzeni ölçüleri ve fiyatıyla gör
          </Link>
        </p>
      </div>

      {/* The guides: what to read before hanging anything. */}
      <div className="mt-section">
        <h3 className="text-[17px] md:text-[18px] font-medium tracking-[-0.01em]">Asmadan önce oku</h3>
        <ul className="mt-2 grid gap-x-12 md:grid-cols-3">
          {GUIDES.map((g) => (
            <li key={g.slug} className="border-b border-text/10 py-4 md:border-b-0 md:border-t md:mt-2">
              <Link href={href(`/rehber/${g.slug}`)} className="group block">
                <span className="block text-[16px] font-medium tracking-[-0.01em] group-hover:text-accent transition-colors">{g.title}</span>
                <span className="mt-1 block text-[14px] leading-[1.55] text-text/65">{g.teaser}</span>
                <span className="mt-2 inline-block text-[14px] font-medium text-accent underline underline-offset-4 decoration-accent/40">
                  Detaylı bilgi için hemen oku
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-head">
        <a href="#top" className="btn-pill btn-accent h-12 px-7 text-[14px]">
          Duvarını tasarla
        </a>
      </div>
    </section>
  );
}
