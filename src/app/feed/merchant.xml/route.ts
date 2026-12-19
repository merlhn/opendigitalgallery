import { FRAMES, FRAME_SIZES, sizeLabel } from "@/lib/frames";
import { POSTERS, localizedPoster, posterImage } from "@/lib/posters";
import { CATEGORY_NAME_KEY } from "@/lib/collections";
import { getTranslator } from "@/lib/i18n";
import { PREP_DAYS, SHIPPING_DAYS } from "@/lib/productInfo";
import { SHIPPING_PRICE_TRY, frameVariantQuery, posterVariantQuery } from "@/lib/merchantSchema";

// /feed/merchant.xml: the product feed for Google Merchant Center (RSS 2.0
// with the g: namespace). One item per variant that ships: each poster as
// a print and as a framed print in every size it comes in, and each frame
// colour in every size. The digital file is left out. Ids match the Offer
// skus in the page schema, and each link opens the page with that variant
// picked (lib/merchantSchema), so feed, schema and page show one price.
// Built once with the site.

export const dynamic = "force-static";

const SITE_URL = "https://opendigitalgallery.com";
const BRAND = "opendigitalgallery";
const POSTER_TAXONOMY = "Home & Garden > Decor > Artwork > Posters, Prints, & Visual Artwork";
const FRAME_TAXONOMY = "Home & Garden > Decor > Picture Frames";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const price = (tl: number) => `${tl.toFixed(2)} TRY`;

type Item = {
  id: string;
  group: string;
  title: string;
  description: string;
  link: string;
  image: string;
  price: number;
  size: string;
  material: string;
  color?: string;
  taxonomy: string;
  type: string;
};

function itemXml(i: Item): string {
  const lines = [
    `<g:id>${esc(i.id)}</g:id>`,
    `<g:item_group_id>${esc(i.group)}</g:item_group_id>`,
    `<g:title>${esc(i.title)}</g:title>`,
    `<g:description>${esc(i.description)}</g:description>`,
    `<g:link>${esc(i.link)}</g:link>`,
    `<g:image_link>${esc(i.image)}</g:image_link>`,
    `<g:availability>in_stock</g:availability>`,
    `<g:price>${price(i.price)}</g:price>`,
    `<g:condition>new</g:condition>`,
    `<g:brand>${BRAND}</g:brand>`,
    `<g:identifier_exists>no</g:identifier_exists>`,
    `<g:google_product_category>${esc(i.taxonomy)}</g:google_product_category>`,
    `<g:product_type>${esc(i.type)}</g:product_type>`,
    `<g:size>${esc(i.size)}</g:size>`,
    `<g:material>${esc(i.material)}</g:material>`,
    ...(i.color ? [`<g:color>${esc(i.color)}</g:color>`] : []),
    `<g:shipping><g:country>TR</g:country><g:service>Standart</g:service><g:price>${price(SHIPPING_PRICE_TRY)}</g:price>` +
      `<g:min_handling_time>0</g:min_handling_time><g:max_handling_time>${PREP_DAYS}</g:max_handling_time>` +
      `<g:min_transit_time>${SHIPPING_DAYS.tr[0]}</g:min_transit_time><g:max_transit_time>${SHIPPING_DAYS.tr[1]}</g:max_transit_time></g:shipping>`,
  ];
  return `<item>\n${lines.map((l) => `  ${l}`).join("\n")}\n</item>`;
}

export function GET() {
  const t = getTranslator("tr");
  const items: Item[] = [];

  for (const poster of POSTERS) {
    const text = localizedPoster(poster, "tr");
    const name = text.knownAs ? `${text.knownAs} (${text.title})` : text.title;
    const url = `${SITE_URL}/posters/${poster.slug}`;
    const image = `${SITE_URL}${posterImage(poster.slug, "hero")}`;
    const type = `Posterler > ${t(CATEGORY_NAME_KEY[poster.category])}`;
    for (const s of poster.sizes) {
      items.push({
        id: `${poster.slug}-print-${s.code}`,
        group: `${poster.slug}-print`,
        title: `${name} · poster baskı ${s.label}`,
        description: text.description,
        link: `${url}${posterVariantQuery("print", s.code)}`,
        image,
        price: s.price,
        size: s.label,
        material: "300 g mat kuşe kağıt",
        taxonomy: POSTER_TAXONOMY,
        type,
      });
      items.push({
        id: `${poster.slug}-framed-${s.code}`,
        group: `${poster.slug}-framed`,
        title: `${name} · çerçeveli tablo ${s.label}`,
        description: text.description,
        link: `${url}${posterVariantQuery("framed", s.code)}`,
        image,
        price: s.framedPrice,
        size: s.label,
        material: "300 g mat kuşe kağıt, ahşap çerçeve",
        taxonomy: POSTER_TAXONOMY,
        type: `${type} > Çerçeveli`,
      });
    }
  }

  for (const frame of FRAMES) {
    const url = `${SITE_URL}/cerceveler/${frame.slug}`;
    for (const s of FRAME_SIZES) {
      items.push({
        id: `cerceve-${frame.slug}-${s.w}x${s.h}`,
        group: `cerceve-${frame.slug}`,
        title: `${frame.name} ahşap poster çerçevesi ${sizeLabel(s)}`,
        description: frame.lead,
        link: `${url}${frameVariantQuery(s.w, s.h)}`,
        image: `${SITE_URL}${frame.photos[0].file}`,
        price: s.price,
        size: sizeLabel(s),
        material: "Ahşap",
        color: frame.name,
        taxonomy: FRAME_TAXONOMY,
        type: "Çerçeveler > Ahşap çerçeve",
      });
    }
  }

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">`,
    `<channel>`,
    `<title>${BRAND}</title>`,
    `<link>${SITE_URL}</link>`,
    `<description>Poster baskı, çerçeveli tablo ve ahşap poster çerçeveleri</description>`,
    ...items.map(itemXml),
    `</channel>`,
    `</rss>`,
  ].join("\n");

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
