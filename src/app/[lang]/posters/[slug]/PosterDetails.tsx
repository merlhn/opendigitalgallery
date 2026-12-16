import { DELIVERY_DETAIL, SAFE_SHIPPING_DETAIL, customDetail, frontDetail, printDetail, type Detail } from "@/lib/productInfo";
import { FRAME_FINISHES } from "./frameFinish";

// "Ürün detayları" on every poster page: the three ways to buy, paper,
// frame and delivery. Paper, front panel, made-to-order and delivery come
// from lib/productInfo, shared with the photo print page.

const finishes = FRAME_FINISHES.map((f, i) => (i === 0 ? f.name : f.name.toLocaleLowerCase("tr-TR")));
const finishList = `${finishes.slice(0, -1).join(", ")} ya da ${finishes[finishes.length - 1]}`;

const DETAILS: Detail[] = [
  {
    title: "Üç seçenek",
    desc: "Posterleri dijital dosya, baskı ya da çerçeveli baskı olarak alıp kullanabilirsin.",
  },
  {
    title: "Dijital",
    desc: "Posterin yüksek çözünürlüklü dosyası 24 saat içinde e-postayla gönderilir; istediğin boyutta kendin bastırabilirsin.",
  },
  printDetail("Posterin"),
  {
    title: "Çerçeve",
    desc: `${finishList} ahşap çerçeve.`,
  },
  frontDetail("posterini"),
  {
    title: "Asarak kullanım",
    desc: "Çerçeveli baskı duvara asılarak kullanılır.",
  },
  customDetail("Her baskı ve çerçeve, siparişin üzerine sana özel üretilir."),
  DELIVERY_DETAIL,
  SAFE_SHIPPING_DETAIL,
];

export default function PosterDetails() {
  return (
    <section className="mt-20 md:mt-32" aria-labelledby="poster-details">
      <h2 id="poster-details" className="display text-balance text-[32px] md:text-[56px]">
        Ürün detayları
      </h2>
      {/* Spans the same width as the product section above; two columns
          on wide screens keep the lines a readable length. */}
      <div className="mt-8 md:mt-10 rounded-[20px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04),0_18px_44px_-14px_rgba(0,0,0,0.14)] px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3.5 md:gap-y-4">
          {DETAILS.map((d) => (
            <li key={d.title} className="flex gap-3 text-[15px] leading-relaxed">
              <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-text" />
              <p className="text-text/70">
                <span className="font-semibold text-text">{d.title}:</span> {d.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
