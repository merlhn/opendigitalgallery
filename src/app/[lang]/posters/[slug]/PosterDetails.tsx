import { DELIVERY_DETAIL, SAFE_SHIPPING_DETAIL, customDetail, frontDetail, printDetail, type Detail } from "@/lib/productInfo";
import ProductDetails from "@/components/ProductDetails";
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
  return <ProductDetails details={DETAILS} />;
}
